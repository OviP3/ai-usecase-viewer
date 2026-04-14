# AI Use Cases Viewer - Agile Environment

A Python Flask web application that displays AI use cases in an agile environment with multiple viewing perspectives based on roles, meetings, or a complete list.

## Features

- **Three View Modes:**
  - **By Roles**: Filter and view use cases by selecting one or multiple roles
  - **By Meetings**: Filter and view use cases by meetings and artifacts
  - **All Use Cases**: Browse all use cases with search functionality

- **Interactive Interface:**
  - Multi-select dropdowns for roles and meetings
  - Real-time search across all use case fields
  - Expandable/collapsible use case cards
  - Statistics dashboard showing total and displayed use cases

- **Data Management:**
  - Reads data from Excel file (XLSX format)
  - Supports multiple sheets: Use cases, Roles, Meetings, Operations

## Installation

1. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

## Running the Application

1. **Start the Flask server:**
   ```bash
   python app.py
   ```

2. **Open your browser and navigate to:**
   ```
   http://localhost:5000
   ```

## Project Structure

```
ai-usecase-viewer/
├── app.py                          # Flask backend application
├── requirements.txt                # Python dependencies
├── data/
│   └── AI Use cases repository.xlsx  # Excel data file
├── static/
│   ├── css/
│   │   └── style.css              # Custom styles
│   └── js/
│       └── app.js                 # Frontend JavaScript
└── templates/
    └── index.html                 # Main HTML template
```

## Excel File Structure

The application expects an Excel file with the following sheets:

1. **AI usecases**: Main use case data
   - Columns: Usecase, Description, Status, Roles, Meetings & artifacts, Operations, Automatable, Automated

2. **Roles**: Role definitions
   - Columns: Role Name, Usecases, Domain

3. **Meetings & Artifacts**: Meeting definitions
   - Columns: Meeting name, Usecases, Domain

4. **Operations**: Operation definitions
   - Columns: Operation Name, Usecases

## Updating Data

To update the use cases:

1. Replace the Excel file in the `data/` folder with your updated file
2. Keep the same filename: `AI Use cases repository.xlsx`
3. Maintain the same sheet structure and column names
4. Refresh the browser to see updated data

## Technologies Used

- **Backend**: Flask (Python)
- **Data Processing**: Pandas, OpenPyXL
- **Frontend**: HTML5, CSS3, JavaScript
- **UI Framework**: Bootstrap 5
- **Icons**: Font Awesome

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Edge
- Safari

## License

Internal use only.
