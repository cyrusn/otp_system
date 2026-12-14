#!/bin/bash
set -euo pipefail

./build.sh
./sync.sh
./run.sh
