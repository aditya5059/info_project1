@'
export default function CompanyLogo({ logo, companyName, primaryColor }) {
    const initials = (companyName || 'TO').slice(0, 2).toUpperCase();

    if (logo) {
        return (
            <img
                src={logo}
                alt={companyName}
                className="company-logo-img"
            />
        );
    }

    return (
        <div
            className="company-logo-badge"
            style={{ backgroundColor: primaryColor }}
        >
            {initials}
        </div>
    );
}
'@ | Set-Content -Encoding utf8 frontend\src\components\CompanyLogo.jsx