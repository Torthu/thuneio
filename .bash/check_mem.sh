#!/bin/bash
echo "Current date and time: $(date)"
echo "Free memory on the server:"
free -h

echo "Memory usage summary:"
vmstat -s

echo "Top 5 memory-consuming processes:"
ps aux --sort=-%mem | head -n 6