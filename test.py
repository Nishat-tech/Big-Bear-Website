import os
import json
import re
from bs4 import BeautifulSoup

def clean_text(text):
    """Clean up extracted text by removing unwanted characters and excessive whitespace."""
    if text is None:
        return ""
    text = text.replace('\xa0', ' ').strip()
    return re.sub(r'\s+', ' ', text)

def extract_van_data(html_content, source_file=None):
    """
    Extracts structured data about a camper van from the HTML content.
    """
    soup = BeautifulSoup(html_content, "lxml")

    van_data = {
        "vehicle_listing": {
            "title": None,
            "description": None,
            "subtitle": None,
            "specifications": {
                "make_model": None,
                "wheelbase": None,
                "drivetrain": None,
                "capacity": {"sits": None, "sleeps": None}
            }
        },
        "sold": False,
        "gallery": [],
        "detailed_features": []
    }

    # Extract Title and Subtitle from the cover and main heading sections
    title_element = soup.find(class_='t468__title')
    if title_element:
        van_data['vehicle_listing']['title'] = clean_text(title_element.get_text())
    
    subtitle_element = soup.find(class_='t468__uptitle')
    if subtitle_element:
        van_data['vehicle_listing']['subtitle'] = clean_text(subtitle_element.get_text())
        
    description_element = soup.find(class_='t468__descr')
    if description_element:
        van_data['vehicle_listing']['description'] = clean_text(description_element.get_text())
    
    # Check for "SOLD" status
    if van_data['vehicle_listing']['title'] and "sold" in van_data['vehicle_listing']['title'].lower():
        van_data['sold'] = True

    # Extract Specifications from the HTML content
    van_data['vehicle_listing']['specifications']['make_model'] = "Promaster" # Based on the page content and meta data
    
    capacity_text_element = soup.find(lambda tag: 'SITS AND SLEEPS' in clean_text(tag.get_text()))
    if capacity_text_element:
        capacity_match = re.search(r'SITS AND SLEEPS (\d+)-(\d+)', clean_text(capacity_text_element.get_text()))
        if capacity_match:
            van_data['vehicle_listing']['specifications']['capacity']['sits'] = capacity_match.group(1)
            van_data['vehicle_listing']['specifications']['capacity']['sleeps'] = capacity_match.group(2)

    # Extract Gallery Images from t662 blocks
    img_sources = set()
    for img_div in soup.select('div.t662__bgimg'):
        src = img_div.get('data-original')
        if src and not src.endswith('.svg') and not src.endswith('__empty__'):
            img_sources.add(src)
    van_data['gallery'] = sorted(list(img_sources))
    
    # Extract Detailed Features from the t396 blocks
    features_section = soup.find(lambda tag: tag.name == 'h2' and 'the features' in clean_text(tag.get_text()).lower())
    if features_section:
        current_category = None
        current_items = []
        
        # We need to correctly identify the category for the first set of items
        first_items_container = features_section.find_next_sibling('div')
        if first_items_container:
            items_raw = clean_text(first_items_container.find('em').get_text(separator='\n'))
            items = [clean_text(item) for item in items_raw.split('\n') if clean_text(item)]
            if items:
                van_data['detailed_features'].append({"category": "General Features", "items": items})

        # Now, find the rest of the features in the t396 block
        features_block = soup.find(id='rec661331374')
        if features_block:
            # Find all headings for categories
            subheadings = features_block.find_all('h3')
            for subheading in subheadings:
                category = clean_text(subheading.get_text())
                items = []
                # Find the next sibling that contains the list items, which is typically a div with <em> tag
                items_container = subheading.find_next_sibling('div')
                if items_container:
                    em_tag = items_container.find('em')
                    if em_tag:
                        items_raw = em_tag.get_text(separator='\n', strip=True)
                        items = [clean_text(line) for line in items_raw.split('\n') if clean_text(line)]
                
                if category and items:
                    van_data['detailed_features'].append({"category": category, "items": items})

    # Extract Contact Information
    contacts_section = soup.find(lambda tag: 'our contacts' in clean_text(tag.get_text()).lower())
    if contacts_section:
        contacts_div = contacts_section.find_next_sibling('div')
        if contacts_div:
            contacts_data = contacts_div.find(class_='t718__contacts')
            if contacts_data:
                # Add contact info as a new category
                contact_items = [clean_text(line) for line in contacts_data.get_text().split('\n') if clean_text(line)]
                van_data['detailed_features'].append({"category": "Contact Information", "items": contact_items})

    return van_data

def convert_single_file_to_json(file_path, output_file_name):
    """
    Handles the file reading, data extraction, and JSON writing for a single file.
    """
    if not os.path.exists(file_path):
        print(f"[ERROR] File not found: {file_path}")
        return

    with open(file_path, "r", encoding="utf-8") as fh:
        html_content = fh.read()
    
    extracted_data = extract_van_data(html_content, source_file=os.path.basename(file_path))
    
    output_path = os.path.join(os.path.dirname(file_path), output_file_name)
    with open(output_path, "w", encoding="utf-8") as json_file:
        json.dump(extracted_data, json_file, indent=4, ensure_ascii=False)
        
    print(f"[SUCCESS] Data from '{os.path.basename(file_path)}' has been successfully extracted and saved to '{output_file_name}'.")

if __name__ == "__main__":
    file_path = r"C:\Users\nisha\Downloads\project5386334_1756960764\project5386334\Blue Whale.html"
    output_file = "Baja.json"
    
    convert_single_file_to_json(file_path, output_file)