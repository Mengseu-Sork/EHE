import ProgramCard from "./ProgramCard";

export default function Programs() {
    const programs = [
        {
            title: "Education",
            color: "border-blue-500",
            description:
                "Building schools and providing quality education.",
        },
        {
            title: "Healthcare",
            color: "border-green-500",
            description:
                "Delivering essential medical services.",
        },
        {
            title: "Economic Development",
            color: "border-teal-500",
            description:
                "Creating sustainable livelihoods.",
        },
    ];

    return (
        <section className="py-16 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-14">
                    <h2 className="text-xl md:text-3xl lg:text-4xl font-bold">
                        What We Do
                    </h2>

                    <p className="text-gray-600 mt-4">
                        Sustainable programs for lasting change
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {programs.map((program, index) => (
                        <ProgramCard
                            key={index}
                            {...program}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}