#!/bin/bash

bucket_url="https://robo-detective.s3.ap-southeast-2.amazonaws.com"

convert_to_url() {
  input_file=$1
  output_file=$2

  # Extract 4th column (file path), skip empty lines and folder entries, then prepend URL
  awk '{print $4}' "$input_file" | grep -v '^$' | grep -v '/$' | while read -r key; do
    echo "${bucket_url}/${key}"
  done > "$output_file"
}

convert_to_url "ai_art_link_list.txt" "ai_art_urls.txt"
convert_to_url "real_art_link_list.txt" "real_art_urls.txt"

echo "Conversion done!"
echo "Files created: ai_art_urls.txt, real_art_urls.txt"
