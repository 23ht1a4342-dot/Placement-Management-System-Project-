import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./CompanyPage.css";

function CompanyPage() {
  const { companyId } = useParams();
  const [companies] = useState([
    { id: 1, name: "TCS", industry: "IT Services", location: "Mumbai", employees: 600000, salary: "₹3.4 LPA" },
    { id: 2, name: "Infosys", industry: "Software", location: "Bengaluru", employees: 300000, salary: "₹7.5 LPA" },
    { id: 3, name: "Wipro", industry: "Consulting", location: "Hyderabad", employees: 250000, salary: "₹5.4 LPA" },
  ]);

  const sortedCompanies = [...companies].sort((a, b) => a.name.localeCompare(b.name));
  const selectedCompany = companies.find((company) => String(company.id) === String(companyId));

  if (companyId && selectedCompany) {
    return (
      <div className="company-page">
        <h2 className="company-page-title">Company Details</h2>
        <table className="company-details-table">
          <tbody>
            <tr>
              <th>Name</th>
              <td>{selectedCompany.name}</td>
            </tr>
            <tr>
              <th>Industry</th>
              <td>{selectedCompany.industry}</td>
            </tr>
            <tr>
              <th>Location</th>
              <td>{selectedCompany.location}</td>
            </tr>
            <tr>
              <th>Employees</th>
              <td>{selectedCompany.employees}</td>
            </tr>
            <tr>
              <th>Salary</th>
              <td>{selectedCompany.salary || "N/A"}</td>
            </tr>
          </tbody>
        </table>
        <Link to="/companies" className="company-back-link">
          Back to Companies
        </Link>
      </div>
    );
  }

  return (
    <div className="company-page">
      <h2 className="company-page-title">Companies</h2>
      <table className="company-table">
        <thead>
          <tr>
            <th>Company Name</th>
            <th>Industry</th>
            <th>Location</th>
            <th>Salary</th>
          </tr>
        </thead>
        <tbody>
          {sortedCompanies.map((company) => (
            <tr key={company.id}>
              <td>
                <Link to={`/companies/${company.id}`} className="company-name company-link">
                  {company.name}
                </Link>
              </td>
              <td>{company.industry}</td>
              <td>{company.location}</td>
              <td>{company.salary || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CompanyPage;
