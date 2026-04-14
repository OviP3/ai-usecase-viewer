from flask import Flask, render_template, jsonify
import pandas as pd
import os

app = Flask(__name__)

# Path to Excel file - use absolute path based on script location
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
EXCEL_FILE = os.path.join(BASE_DIR, 'data', 'AI Use cases repository.xlsx')

def load_data():
    """Load and process data from Excel file"""
    try:
        # Read all sheets - header is in row 2 (index 1)
        usecases_df = pd.read_excel(EXCEL_FILE, sheet_name='AI usecases', header=1)
        roles_df = pd.read_excel(EXCEL_FILE, sheet_name='Roles', header=1)
        meetings_df = pd.read_excel(EXCEL_FILE, sheet_name='Meetings & Artifacts', header=1)
        operations_df = pd.read_excel(EXCEL_FILE, sheet_name='Operations', header=1)
        
        # Process use cases
        usecases = []
        for idx, row in usecases_df.iterrows():
            # Skip empty rows
            if pd.isna(row.get('Usecase')):
                continue
                
            usecase = {
                'name': str(row.get('Usecase', '')),
                'description': str(row.get('Description', '')) if pd.notna(row.get('Description')) else '',
                'status': str(row.get('Status', '')) if pd.notna(row.get('Status')) else '',
                'roles': str(row.get('Roles', '')) if pd.notna(row.get('Roles')) else '',
                'meetings': str(row.get('Meetings & artifacts', '')) if pd.notna(row.get('Meetings & artifacts')) else '',
                'operations': str(row.get('Operations', '')) if pd.notna(row.get('Operations')) else '',
                'automatable': str(row.get('Automatable', '')) if pd.notna(row.get('Automatable')) else '',
                'automated': str(row.get('Automated', '')) if pd.notna(row.get('Automated')) else ''
            }
            usecases.append(usecase)
        
        print(f"Processed {len(usecases)} use cases")
        
        # Process roles
        roles = []
        for _, row in roles_df.iterrows():
            if pd.notna(row.get('Role Name')):
                roles.append({
                    'name': str(row.get('Role Name', '')),
                    'domain': str(row.get('Domain', '')) if pd.notna(row.get('Domain')) else ''
                })
        
        # Process meetings
        meetings = []
        for _, row in meetings_df.iterrows():
            if pd.notna(row.get('Meeting name')):
                meetings.append({
                    'name': str(row.get('Meeting name', '')),
                    'domain': str(row.get('Domain', '')) if pd.notna(row.get('Domain')) else ''
                })
        
        # Process operations
        operations = []
        for _, row in operations_df.iterrows():
            if pd.notna(row.get('Operation Name')):
                operations.append({
                    'name': str(row.get('Operation Name', ''))
                })
        
        return {
            'usecases': usecases,
            'roles': roles,
            'meetings': meetings,
            'operations': operations
        }
    except Exception as e:
        print(f"Error loading data: {str(e)}")
        return {
            'usecases': [],
            'roles': [],
            'meetings': [],
            'operations': []
        }

@app.route('/')
def index():
    """Serve the main page"""
    return render_template('index.html')

@app.route('/api/data')
def get_data():
    """API endpoint to get all data"""
    data = load_data()
    return jsonify(data)

@app.route('/api/usecases')
def get_usecases():
    """API endpoint to get all use cases"""
    data = load_data()
    return jsonify(data['usecases'])

@app.route('/api/roles')
def get_roles():
    """API endpoint to get all roles"""
    data = load_data()
    return jsonify(data['roles'])

@app.route('/api/meetings')
def get_meetings():
    """API endpoint to get all meetings"""
    data = load_data()
    return jsonify(data['meetings'])

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
