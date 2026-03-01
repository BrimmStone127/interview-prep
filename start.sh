#!/bin/bash

# Interview Prep Daily Starter
# Run this to begin your practice session

echo "🚀 Interview Prep Session Starting..."
echo ""

# Show current directory structure
echo "📁 Your prep workspace:"
ls -1

echo ""
echo "What do you want to focus on today?"
echo ""
echo "1) Behavioral - Write STAR stories"
echo "2) System Design - Document architecture"
echo "3) Algorithms - Practice problems"
echo "4) Review - Read your notes"
echo ""
read -p "Choose (1-4): " choice

case $choice in
  1)
    echo "Opening behavioral prep..."
    vim behavioral/STAR-template.md
    ;;
  2)
    echo "Opening system design..."
    vim system-design/ame-architecture.md
    ;;
  3)
    echo "Opening algorithm practice..."
    vim algorithms/functional-patterns.js
    ;;
  4)
    echo "Opening your notes..."
    vim notes/daily-log.md
    ;;
  *)
    echo "Invalid choice. Opening README..."
    vim README.md
    ;;
esac

echo ""
echo "✅ Session complete! Don't forget to log what you learned:"
echo "   vim notes/daily-log.md"
