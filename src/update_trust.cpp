// SPDX-License-Identifier: GPL-3.0-only
#include "update_trust.h"
#ifndef NOMINMAX
#define NOMINMAX
#endif
#include <windows.h>
#include <bcrypt.h>
#include <softpub.h>
#include <wintrust.h>
#include <QCryptographicHash>
#include <QDir>
#include <cstring>
#include <string>
#include <vector>

namespace soundcurrent::updates {

Signature authenticode(const QString &path) {
    const std::wstring wide = path.toStdWString();
    WINTRUST_FILE_INFO file{};
    file.cbStruct = sizeof(file);
    file.pcwszFilePath = wide.c_str();
    WINTRUST_DATA data{};
    data.cbStruct = sizeof(data);
    data.dwUIChoice = WTD_UI_NONE;
    data.fdwRevocationChecks = WTD_REVOKE_WHOLECHAIN;
    data.dwUnionChoice = WTD_CHOICE_FILE;
    data.pFile = &file;
    data.dwStateAction = WTD_STATEACTION_VERIFY;
    data.dwProvFlags = WTD_REVOCATION_CHECK_CHAIN_EXCLUDE_ROOT;
    GUID action = WINTRUST_ACTION_GENERIC_VERIFY_V2;
    const LONG status = WinVerifyTrust(static_cast<HWND>(INVALID_HANDLE_VALUE), &action, &data);
    data.dwStateAction = WTD_STATEACTION_CLOSE;
    WinVerifyTrust(static_cast<HWND>(INVALID_HANDLE_VALUE), &action, &data);
    if (status == ERROR_SUCCESS) return Signature::Valid;
    if (status == TRUST_E_NOSIGNATURE || status == TRUST_E_SUBJECT_FORM_UNKNOWN ||
        status == TRUST_E_PROVIDER_UNKNOWN)
        return Signature::Unsigned;
    return Signature::Invalid;
}

bool releaseSignatureValid(const QByteArray &publicKey, const QByteArray &message, const QByteArray &signature) {
    if (publicKey.size() != 64 || signature.size() != 64) return false;
    BCRYPT_ALG_HANDLE algorithm = nullptr;
    if (!BCRYPT_SUCCESS(BCryptOpenAlgorithmProvider(&algorithm, BCRYPT_ECDSA_P256_ALGORITHM, nullptr, 0))) return false;
    std::vector<unsigned char> blob(sizeof(BCRYPT_ECCKEY_BLOB) + 64);
    BCRYPT_ECCKEY_BLOB header{BCRYPT_ECDSA_PUBLIC_P256_MAGIC, 32};
    std::memcpy(blob.data(), &header, sizeof(header));
    std::memcpy(blob.data() + sizeof(header), publicKey.constData(), 64);
    BCRYPT_KEY_HANDLE key = nullptr;
    bool valid = false;
    if (BCRYPT_SUCCESS(BCryptImportKeyPair(algorithm, nullptr, BCRYPT_ECCPUBLIC_BLOB, &key, blob.data(),
                                           static_cast<ULONG>(blob.size()), 0))) {
        auto digest = QCryptographicHash::hash(message, QCryptographicHash::Sha256);
        QByteArray sig = signature;
        valid = BCRYPT_SUCCESS(BCryptVerifySignature(key, nullptr,
            reinterpret_cast<PUCHAR>(digest.data()), static_cast<ULONG>(digest.size()),
            reinterpret_cast<PUCHAR>(sig.data()), static_cast<ULONG>(sig.size()), 0));
        BCryptDestroyKey(key);
    }
    BCryptCloseAlgorithmProvider(algorithm, 0);
    return valid;
}

LockedFile::LockedFile(const QString &path) : handle_(INVALID_HANDLE_VALUE) {
    const std::wstring wide = QDir::toNativeSeparators(path).toStdWString();
    // FILE_SHARE_READ only: others may read or execute it, but not write,
    // rename or delete it while this handle is open.
    handle_ = CreateFileW(wide.c_str(), GENERIC_READ, FILE_SHARE_READ, nullptr, OPEN_EXISTING,
                          FILE_ATTRIBUTE_NORMAL | FILE_FLAG_SEQUENTIAL_SCAN, nullptr);
}

LockedFile::~LockedFile() {
    if (isOpen()) CloseHandle(static_cast<HANDLE>(handle_));
}

bool LockedFile::isOpen() const { return handle_ != INVALID_HANDLE_VALUE && handle_ != nullptr; }

qint64 LockedFile::size() const {
    LARGE_INTEGER size{};
    return isOpen() && GetFileSizeEx(static_cast<HANDLE>(handle_), &size) ? qint64(size.QuadPart) : -1;
}

QByteArray LockedFile::sha256Hex() const {
    if (!isOpen()) return {};
    const auto handle = static_cast<HANDLE>(handle_);
    LARGE_INTEGER start{};
    if (!SetFilePointerEx(handle, start, nullptr, FILE_BEGIN)) return {};
    QCryptographicHash hash(QCryptographicHash::Sha256);
    std::vector<char> buffer(1 << 16);
    for (;;) {
        DWORD got = 0;
        if (!ReadFile(handle, buffer.data(), static_cast<DWORD>(buffer.size()), &got, nullptr)) return {};
        if (got == 0) break;
        hash.addData(QByteArrayView(buffer.data(), qsizetype(got)));
    }
    return hash.result().toHex();
}

} // namespace soundcurrent::updates
