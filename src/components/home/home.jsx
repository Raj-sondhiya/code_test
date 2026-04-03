import { Footer, Table } from "@cloudstrytech/ui-components";
import "./home.css";

export default function IssuerPage() {
    const columns = [
        { key: "id", label: "ID" },
        { key: "orgName", label: "Organization Name" },
        { key: "location", label: "Location" },
        { key: "name", label: "Contact person" },
        { key: "email", label: "Primary Email" },
        { key: "website", label: "Website" },
        { key: "createdAt", label: "Created At", width: "140px" }, // override width
    ];

    const data = [];

    return (
        <>
            <div className="table-container">
                <Table
                    title="Issuer List"
                    columns={columns}
                    data={data}
                />
            </div>

            <Footer />
        </>

    );
}
