# Sarhad College Recruiter Management System

A modern, lightweight candidate recruitment and management system designed specifically for the HR department of Sarhad College. This system streamlines the entire candidate lifecycle from application to hiring decision.

## Overview

The Recruiter Management System is a simple yet powerful tool that enables HR personnel to efficiently manage candidate information, track recruitment progress, and generate actionable insights. With an intuitive interface and JSON-based file storage, it provides quick access and reliable data persistence without complex database setups.

## Features

### Core Candidate Management
- **Add Candidates**: Create new candidate entries with comprehensive information
  - Full name, email, and phone number
  - Applied position (select from predefined list or add custom)
  - Application and interview dates
  - Current status tracking
  - Salary information (optional)
  - Additional notes and comments

- **Edit & Update**: Modify any candidate information at any time
  - Quick edit access from candidate list
  - Real-time validation and error handling
  - Preserve existing data while making updates

- **Delete Candidates**: Remove outdated or incorrect records with confirmation

- **View Details**: Access complete candidate profile with all information

### Search & Filtering
- **Status Filter**: Quick view of candidates by status
  - Applied
  - Interview Pending
  - Rejected
  - Hired

- **Position Filter**: Filter candidates by the role they applied for

- **Text Search**: Search by candidate name or email address

- **Date Range Filter**: Find candidates by application or interview dates

- **Reset Filters**: Clear all filters to view complete candidate database

### Dashboard & Overview
- **Quick Stats**: At-a-glance summary cards showing:
  - Total number of candidates
  - Candidates hired
  - Candidates rejected
  - Candidates pending interview

- **Recent Candidates**: Display of latest candidate entries with quick action links

- **Navigation Hub**: Easy access to all main system features

### Reports & Analytics
- **Status Summary Report**
  - Count and percentage breakdown by candidate status
  - Visual representation of recruitment funnel

- **Position-wise Breakdown**
  - Bar chart showing candidates by position
  - Hiring statistics per position
  - Detailed table with counts for each role

- **CSV Export**
  - Export full candidate database to Excel/CSV format
  - Useful for additional analysis or backup
  - Preserves all candidate information

### Position Management
- **Predefined Positions**: System comes with common positions
- **Custom Positions**: Add new position types as needed
  - Directly from the candidate form
  - Flexible for organization-specific roles

## Technology Stack

### Frontend
- **Next.js 16**: Modern React framework with App Router
- **React 19**: Latest React features for optimal performance
- **TypeScript**: Type-safe code for reliability
- **Tailwind CSS**: Utility-first styling framework
- **shadcn/ui**: Pre-built, accessible UI components
- **Recharts**: Professional charts and visualizations

### Backend
- **Next.js API Routes**: Serverless API endpoints
- **Node.js**: JavaScript runtime
- **Zod**: Schema validation and parsing

### Data Storage
- **JSON Files**: Human-readable, easy to backup file-based storage
- **File System**: Data persisted in `/db` folder
  - `candidates.json`: All candidate records
  - `positions.json`: Available job positions

## Project Structure

```
├── app/
│   ├── page.tsx                 # Dashboard home page
│   ├── layout.tsx               # Root layout wrapper
│   ├── candidates/
│   │   ├── page.tsx             # Candidates list and management
│   │   ├── new/page.tsx         # Add new candidate form
│   │   └── [id]/page.tsx        # Edit existing candidate
│   ├── reports/
│   │   └── page.tsx             # Analytics and reporting
│   └── api/
│       ├── candidates/
│       │   ├── route.ts         # List & create candidates
│       │   └── [id]/route.ts    # Get, update, delete candidate
│       ├── positions/
│       │   └── route.ts         # Get & add positions
│       ├── reports/
│       │   ├── summary/route.ts       # Status summary stats
│       │   ├── by-position/route.ts   # Position breakdown
│       │   └── export-csv/route.ts    # CSV export
│       └── init/route.ts         # Database initialization
│
├── components/
│   ├── candidates/
│   │   ├── candidate-form.tsx    # Add/edit candidate form
│   │   ├── candidate-table.tsx   # Candidates list table
│   │   ├── status-badge.tsx      # Status color-coded badge
│   │   └── filter-sidebar.tsx    # Filter controls
│   ├── reports/
│   │   ├── status-summary.tsx    # Status summary cards
│   │   ├── position-breakdown.tsx # Position chart
│   │   └── export-button.tsx     # CSV export button
│   ├── shared/
│   │   ├── navbar.tsx            # Top navigation bar
│   │   └── layout-wrapper.tsx    # Layout container
│   └── ui/
│       └── [shadcn components]   # Pre-built UI components
│
├── lib/
│   ├── db.ts                     # Database operations
│   ├── types.ts                  # TypeScript interfaces
│   └── validators.ts             # Data validation schemas
│
├── hooks/
│   └── use-toast.ts              # Toast notification hook
│
├── db/                           # Data storage directory
│   ├── candidates.json           # Candidate records
│   └── positions.json            # Position list
│
└── public/                       # Static assets
```

## Getting Started

### Prerequisites
- Node.js 18+ or higher
- npm, yarn, or pnpm package manager

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd sarhad-college-recruiter
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   # or
   yarn dev
   ```

4. **Access the application**
   - Open [http://localhost:3000](http://localhost:3000) in your browser
   - The system will automatically initialize the database on first access

### Optional: Initialize with Sample Data
To populate the system with sample candidates for testing:
```bash
curl http://localhost:3000/api/init
```

This will add:
- Sample candidate records
- Default job positions (Software Engineer, HR Manager, Data Analyst, etc.)

## Usage Guide

### Adding a Candidate
1. Click "Add Candidate" button from the Candidates page
2. Fill in required fields (Name, Email, Position)
3. Select a predefined position OR click "Add Custom Position" to create a new role
4. Enter optional information (phone, salary, interview date)
5. Click "Add Candidate" to save

### Managing Candidates
1. **View All**: Navigate to Candidates page to see full list
2. **Filter**: Use the filter sidebar to narrow down results
3. **Edit**: Click any candidate row to edit their information
4. **Delete**: Use the delete button with confirmation
5. **Change Status**: Update status directly when editing

### Generating Reports
1. Go to Reports page
2. View status summary showing all candidate statistics
3. Check position breakdown for role-specific insights
4. Export all data to CSV for external analysis

### Filtering & Searching
- Use the left sidebar on Candidates page
- Filter by Status, Position, or Name/Email
- Apply multiple filters simultaneously
- Reset all filters to see complete database

## Data Model

### Candidate Record
```typescript
{
  id: string (UUID)
  name: string
  email: string
  phone: string
  position: string
  applicationDate: string (YYYY-MM-DD)
  interviewDate?: string (YYYY-MM-DD)
  status: "Applied" | "Interview Pending" | "Rejected" | "Hired"
  salary?: number
  notes?: string
  createdAt: string (ISO 8601)
  updatedAt: string (ISO 8601)
}
```

### Position Record
```typescript
{
  name: string (unique)
}
```

## API Endpoints

### Candidates
- `GET /api/candidates` - List all candidates (supports filtering)
- `POST /api/candidates` - Create new candidate
- `GET /api/candidates/[id]` - Get single candidate
- `PUT /api/candidates/[id]` - Update candidate
- `DELETE /api/candidates/[id]` - Delete candidate

### Positions
- `GET /api/positions` - List all positions
- `POST /api/positions` - Add new position

### Reports
- `GET /api/reports/summary` - Get status summary statistics
- `GET /api/reports/by-position` - Get position breakdown data
- `GET /api/reports/export-csv` - Export candidates as CSV

### System
- `GET /api/init` - Initialize database with sample data

## File Storage

All data is stored as JSON files in the `db/` folder:

### candidates.json Structure
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+92-300-1234567",
    "position": "Software Engineer",
    "applicationDate": "2024-03-01",
    "interviewDate": "2024-03-15",
    "status": "Interview Pending",
    "salary": 150000,
    "notes": "Strong technical background",
    "createdAt": "2024-03-01T10:00:00Z",
    "updatedAt": "2024-03-01T10:00:00Z"
  }
]
```

### positions.json Structure
```json
[
  "Software Engineer",
  "Data Analyst",
  "HR Manager",
  "Marketing Specialist",
  "Finance Officer"
]
```

## Backup & Data Safety

### Backing Up Data
The JSON files can be easily backed up:
1. Copy the entire `db/` folder to a secure location
2. Store backups regularly to prevent data loss
3. Keep versioned backups for recovery options

### Restoring Data
Simply replace the `db/` folder contents with backed-up files.

## Customization

### Adding New Candidate Fields
1. Update `CandidateInput` type in `lib/types.ts`
2. Add validation in `lib/validators.ts`
3. Update form in `components/candidates/candidate-form.tsx`
4. Update table in `components/candidates/candidate-table.tsx`
5. Update API routes as needed

### Changing Status Options
Update the `statuses` array in `components/candidates/candidate-form.tsx`:
```typescript
const statuses: CandidateStatus[] = ["Applied", "Interview Pending", "Rejected", "Hired"];
```

### Modifying UI Colors & Styling
- Colors are defined via Tailwind CSS classes
- Modify color theme in `app/globals.css`
- Status colors in `components/candidates/status-badge.tsx`

## Performance Considerations

- **File-based Storage**: Works well for small to medium teams (up to 5000+ candidates)
- **JSON Parsing**: All data loaded into memory on each request
- **Recommended Upgrades**: For larger datasets, consider migrating to a database like Supabase or Neon

## Troubleshooting

### Database Initialization Issues
If the `db/` folder isn't created automatically:
1. Create `db/` folder in project root
2. Call `/api/init` endpoint
3. Check browser console for errors

### Missing Data After Restart
- Ensure `db/` folder is in git tracking (if using Git)
- Check file permissions on `db/` folder
- Verify sufficient disk space

### Form Validation Errors
- Check browser console for detailed error messages
- Ensure all required fields are filled
- Verify date formats are correct (YYYY-MM-DD)

## Deployment

### Vercel Deployment
1. Push code to GitHub
2. Connect repository to Vercel
3. Vercel automatically detects Next.js
4. Deploy with one click

**Note**: File-based storage works with Vercel but data persists only during deployment. For persistent storage across deployments, integrate a database service.

### Other Platforms
- **Netlify**: Not recommended (no persistent file system)
- **Self-hosted**: Works with traditional servers, VPS, or Docker
- **Docker**: Can containerize the application

## Security Notes

- No authentication layer (as per design for internal use)
- Ensure system is only accessible within organization network
- Regular backups recommended for data safety
- Consider adding authentication for production use

## Future Enhancements

Potential features for future versions:
- Email notifications for interview scheduling
- Bulk candidate import from CSV
- Advanced analytics and trend reports
- User authentication and access control
- Interview feedback and rating system
- Automated email responses to candidates
- Integration with job posting platforms
- Mobile application
- Real-time synchronization

## Support & Maintenance

### Reporting Issues
If you encounter issues:
1. Check the troubleshooting section above
2. Review browser console for error messages
3. Verify all files are in correct locations
4. Check file permissions and disk space

### Getting Help
- Review the Technology Stack section for component documentation
- Check API endpoint documentation for integration help
- Examine existing components for implementation examples

## License

This project is developed for Sarhad College HR Department.

## Version History

- **v1.0.0** (March 2024): Initial release
  - Core candidate management
  - Basic filtering and search
  - Reports and analytics
  - CSV export functionality
  - Custom position support
  - JSON file-based storage

---

**Last Updated**: March 2024

For questions or suggestions about this system, contact the IT department at Sarhad College.
