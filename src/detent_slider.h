// SPDX-License-Identifier: GPL-3.0-only
#pragma once
// A horizontal slider that moves between fixed stops (detents) and shows its
// value beside it. A value set from elsewhere, such as zooming a graph or
// loading a preset, is kept exactly; the handle then rests on the nearest stop.
#include <QEvent>
#include <QFontMetrics>
#include <QHBoxLayout>
#include <QLabel>
#include <QSignalBlocker>
#include <QSlider>
#include <QWidget>
#include <algorithm>
#include <cmath>
#include <functional>
#include <utility>
#include <vector>

namespace soundcurrent::ui {

class DetentSlider : public QWidget {
public:
    DetentSlider(std::vector<double> stops, std::function<QString(double)> format, QWidget *parent = nullptr)
        : QWidget(parent), stops_(std::move(stops)), format_(std::move(format)) {
        auto *row = new QHBoxLayout(this);
        row->setContentsMargins(0, 0, 0, 0);
        slider_ = new QSlider(Qt::Horizontal);
        slider_->setLayoutDirection(Qt::LeftToRight);
        slider_->setRange(0, int(stops_.size()) - 1);
        slider_->setSingleStep(1);
        slider_->setPageStep(std::max(1, int(stops_.size()) / 8));
        slider_->setTickPosition(QSlider::TicksBelow);
        slider_->setTickInterval(1);
        label_ = new QLabel;
        label_->setTextFormat(Qt::PlainText);
        label_->setAlignment(Qt::AlignRight | Qt::AlignVCenter);
        row->addWidget(slider_, 1);
        row->addWidget(label_);
        QObject::connect(slider_, &QSlider::valueChanged, this, [this](int index) {
            value_ = stops_[std::size_t(std::clamp(index, 0, int(stops_.size()) - 1))];
            showValue();
            if (onChanged) onChanged(value_);
        });
        reserveLabelWidth();
        setValue(stops_.front());
    }
    double value() const { return value_; }
    // Show `value` without reporting a change.
    void setValue(double value) {
        value_ = value;
        const QSignalBlocker blocked(slider_);
        slider_->setValue(nearest(value));
        showValue();
    }
    // Set `value` as if the person had chosen it, reporting the change.
    void choose(double value) {
        setValue(value);
        if (onChanged) onChanged(value_);
    }
    QSlider *slider() const { return slider_; }
    void setAccessibleName(const QString &name) {
        QWidget::setAccessibleName(name);
        slider_->setAccessibleName(name);
        slider_->setToolTip(name);
    }
    std::function<void(double)> onChanged;

protected:
    void changeEvent(QEvent *event) override {
        QWidget::changeEvent(event);
        if (event->type() == QEvent::FontChange || event->type() == QEvent::LanguageChange) reserveLabelWidth();
    }

private:
    int nearest(double value) const {
        int best = 0;
        for (int i = 1; i < int(stops_.size()); ++i)
            if (std::abs(stops_[std::size_t(i)] - value) < std::abs(stops_[std::size_t(best)] - value)) best = i;
        return best;
    }
    void showValue() {
        label_->setText(format_(value_));
        slider_->setAccessibleDescription(label_->text());
    }
    // The label keeps one width, so the slider does not jump as the value changes.
    void reserveLabelWidth() {
        const QFontMetrics metrics(label_->font());
        int width = 0;
        for (const double stop : stops_) width = std::max(width, metrics.horizontalAdvance(format_(stop)));
        label_->setMinimumWidth(width + 6);
    }
    std::vector<double> stops_;
    std::function<QString(double)> format_;
    QSlider *slider_ = nullptr;
    QLabel *label_ = nullptr;
    double value_ = 0;
};

} // namespace soundcurrent::ui
