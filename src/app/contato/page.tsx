import contato from '@/data/contato.json';

export default function ContatoPage() {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Contato</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h2 className="text-2xl font-bold mb-4">Informações de Contato</h2>
                    <p className="mb-2">
                        <strong>Email:</strong> {contato.email || 'Em breve'}
                    </p>
                    <p>
                        <strong>Telefone:</strong> {contato.telefone || 'Em breve'}
                    </p>
                </div>
                <div>
                    <h2 className="text-2xl font-bold mb-4">Redes Sociais</h2>
                    <ul>
                        {contato.redesSociais.map((rede, index) => (
                            <li key={index}>
                                <a href={rede.url} target="_blank" rel="noopener noreferrer">
                                    <i className={rede.icon}></i>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
