#!/bin/bash

# Git account switcher — toggle between work and personal git config

WORK_NAME="Ajay Tytan"
WORK_EMAIL="ajayk@tytantech.com"

PERSONAL_NAME="Ajay Kumar Josyula"
PERSONAL_EMAIL="ak961421@gmail.com"

usage() {
  echo "Usage: $0 [work|personal]"
  echo ""
  echo "  work      — $WORK_NAME <$WORK_EMAIL>"
  echo "  personal  — $PERSONAL_NAME <$PERSONAL_EMAIL>"
  exit 1
}

case "$1" in
  work)
    git config user.name "$WORK_NAME"
    git config user.email "$WORK_EMAIL"
    ;;
  personal)
    git config user.name "$PERSONAL_NAME"
    git config user.email "$PERSONAL_EMAIL"
    ;;
  *)
    usage
    ;;
esac

echo "Switched to: $(git config user.name) <$(git config user.email)>"
