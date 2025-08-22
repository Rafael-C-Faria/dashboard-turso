'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsuarios() {
      try {
        const response = await fetch('/api/usuarios');
        const data = await response.json();
        
        if (response.ok) {
          setUsuarios(data); // ✅ Agora é um array
        } else {
          setError(data.error || 'Erro ao carregar usuários');
        }
      } catch (error) {
        setError('Erro de conexão');
      } finally {
        setLoading(false);
      }
    }

    fetchUsuarios();
  }, []);

  if (loading) return <div>Carregando usuários...</div>;
  if (error) return <div style={{ color: 'red' }}>Erro: {error}</div>;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Dashboard de Usuários</h1>
      
      <div style={{ marginTop: '20px' }}>
        <h2>Lista de Usuários</h2>
        {usuarios.length === 0 ? (
          <p>Nenhum usuário encontrado</p>
        ) : (
          usuarios.map((usuario) => (
            <div key={usuario.id} style={{ 
              border: '1px solid #ccc', 
              padding: '15px', 
              margin: '10px 0',
              borderRadius: '5px'
            }}>
              <h3>{usuario.nome}</h3>
              <p>ID: {usuario.id}</p>
              <p>Idade: {usuario.idade} anos</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}