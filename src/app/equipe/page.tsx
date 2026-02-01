import equipe from '@/data/equipe.json';

export default function EquipePage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Equipe</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {equipe.map((membro, index) => (
                    <div key={index} className="bg-white rounded-lg shadow-md p-6">
                        <img src={membro.imageUrl} alt={membro.name} className="w-32 h-32 rounded-full mx-auto mb-4" />
                        <h2 className="text-xl font-bold text-center mb-2">{membro.name}</h2>
                        <p className="text-gray-600 text-center">{membro.role}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
