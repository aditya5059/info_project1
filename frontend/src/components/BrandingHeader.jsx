@'
    import CompanyLogo from './CompanyLogo';

export default function BrandingHeader({ tenant }) {
    return (
        <header className="branding-header">
            <CompanyLogo
                logo={tenant?.branding?.logo}
                companyName={tenant?.companyName}
                primaryColor={tenant?.branding?.primaryColor}
            />

            <h1>{tenant?.companyName || 'TenantOS'}</h1>

            <p>Welcome back! Please sign in to continue.</p>
        </header>
    );
}
'@ | Set-Content -Encoding utf8 frontend\src\components\BrandingHeader.jsx