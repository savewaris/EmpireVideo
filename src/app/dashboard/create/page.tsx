import { CreateSeriesWizard } from "@/components/create-series-wizard";

export default function CreateSeriesPage() {
    return (
        <div className="container mx-auto py-10">
            <h1 className="text-3xl font-bold text-center mb-8">Start a New Empire</h1>
            <CreateSeriesWizard />
        </div>
    );
}
