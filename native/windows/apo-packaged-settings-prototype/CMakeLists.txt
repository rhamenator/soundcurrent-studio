cmake_minimum_required(VERSION 3.24)
project(soundcurrent_apo_packaged_settings LANGUAGES CXX)

if(NOT WIN32)
  message(FATAL_ERROR "This proof of concept builds only with the Windows SDK.")
endif()

add_executable(SoundCurrentApoSettings WIN32 main.cpp)
target_compile_features(SoundCurrentApoSettings PRIVATE cxx_std_20)
target_compile_definitions(SoundCurrentApoSettings PRIVATE NOMINMAX WIN32_LEAN_AND_MEAN UNICODE _UNICODE)
if(MSVC)
  target_compile_options(SoundCurrentApoSettings PRIVATE /W4 /permissive- /utf-8)
else()
  target_compile_options(SoundCurrentApoSettings PRIVATE -Wall -Wextra -Wpedantic)
endif()
target_link_libraries(SoundCurrentApoSettings PRIVATE ole32 propsys uuid)

configure_file(Package.appxmanifest "${CMAKE_CURRENT_BINARY_DIR}/Package.appxmanifest" COPYONLY)
