export default function ProgramCard({
    title,
    description,
    color,
}) {
    return (
        <div
            className={`bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6 border-t-4 ${color}`}
        >
            <h3 className="text-xl md:text-2xl font-bold mb-4">
                {title}
            </h3>

            <p className="text-gray-600 leading-7">
                {description}
            </p>

            <button className="mt-6 text-emerald-600 font-semibold">
                Learn More →
            </button>
            
        </div>
    );
}