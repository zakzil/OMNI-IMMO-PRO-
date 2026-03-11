'use client';
import Image from 'next/image'
import { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('omni');

  // Produits de luxe OMNI
  const produits = [
    { 
      id: 1, 
      nom: 'Rolex Daytona', 
      prix: '18 500 €', 
      image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=400',
      description: 'Montre chronographe en or rose'
    },
    { 
      id: 2, 
      nom: 'Sac Hermès Birkin', 
      prix: '12 900 €', 
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400',
      description: 'Cuir noir, édition limitée'
    },
    { 
      id: 3, 
      nom: 'Bracelet Cartier Love', 
      prix: '5 200 €', 
      image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=400',
      description: 'Or jaune, diamants'
    },
    { 
      id: 4, 
      nom: 'Champagne Dom Pérignon', 
      prix: '450 €', 
      image: 'https://images.unsplash.com/photo-1592919505780-303950717480?w=400',
      description: 'Millésime 2012, coffret cadeau'
    },
  ];

  // Professionnels IMMO PRO
  const pros = [
    { 
      id: 1, 
      nom: 'Jean Dupont', 
      metier: 'Agent immobilier', 
      ville: 'Paris 16e', 
      note: 4.9, 
      avis: 127,
      image: 'https://randomuser.me/api/portraits/men/1.jpg',
      specialite: 'Luxe & Prestige'
    },
    { 
      id: 2, 
      nom: 'Marie Martin', 
      metier: 'Diagnostiqueur DPE', 
      ville: 'Lyon 3e', 
      note: 4.8, 
      avis: 89,
      image: 'https://randomuser.me/api/portraits/women/1.jpg',
      specialite: 'DPE & Diagnostics'
    },
    { 
      id: 3, 
      nom: 'Pierre Bernard', 
      metier: 'Notaire', 
      ville: 'Bordeaux', 
      note: 5.0, 
      avis: 42,
      image: 'https://randomuser.me/api/portraits/men/2.jpg',
      specialite: 'Droit immobilier'
    },
    { 
      id: 4, 
      nom: 'Sophie Dubois', 
      metier: 'Architecte', 
      ville: 'Lille', 
      note: 4.7, 
      avis: 56,
      image: 'https://randomuser.me/api/portraits/women/2.jpg',
      specialite: 'Rénovation & Construction'
    },
  ];

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* En-tête avec onglets */}
      <div style={{
        display: 'flex',
        position: 'sticky',
        top: 0,
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '2px solid #e5e7eb',
        zIndex: 10
      }}>
        <button
          onClick={() => setActiveTab('omni')}
          style={{
            flex: 1,
            padding: '16px',
            border: 'none',
            background: activeTab === 'omni' ? '#f59e0b' : 'transparent',
            color: activeTab === 'omni' ? 'white' : '#374151',
            fontWeight: 'bold',
            fontSize: '18px',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
        >
          ✨ OMNI
        </button>
        <button
          onClick={() => setActiveTab('immo')}
          style={{
            flex: 1,
            padding: '16px',
            border: 'none',
            background: activeTab === 'immo' ? '#3b82f6' : 'transparent',
            color: activeTab === 'immo' ? 'white' : '#374151',
            fontWeight: 'bold',
            fontSize: '18px',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
        >
          🏢 IMMO PRO
        </button>
      </div>

      {/* Contenu principal */}
      <div style={{ padding: '20px 16px 80px 16px' }}>
        {activeTab === 'omni' ? (
          <div>
            <h1 style={{ 
              fontSize: '28px', 
              color: '#f59e0b',
              marginBottom: '20px',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
            }}>
              Collection Prestige
            </h1>
            <p style={{ color: 'white', marginBottom: '20px', opacity: 0.9 }}>
              Découvrez notre sélection exceptionnelle
            </p>
            
            {produits.map(p => (
              <div key={p.id} style={{
                background: 'white',
                borderRadius: '15px',
                marginBottom: '16px',
                padding: '15px',
                display: 'flex',
                alignItems: 'center',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s',
                cursor: 'pointer'
              }}>
                <Image 
                  src={p.image} 
                  alt={p.nom}
                  width={80}
                  height={80}
                  style={{
                    borderRadius: '10px',
                    objectFit: 'cover',
                    marginRight: '16px'
                  }}
                />
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '4px' }}>{p.nom}</h3>
                  <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '4px' }}>{p.description}</p>
                  <p style={{ color: '#f59e0b', fontWeight: 'bold', fontSize: '18px' }}>{p.prix}</p>
                </div>
                <button style={{
                  background: '#f59e0b',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  color: 'white',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}>
                  Voir
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <h1 style={{ 
              fontSize: '28px', 
              color: '#3b82f6',
              marginBottom: '10px',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
            }}>
              Professionnels Certifiés
            </h1>
            <p style={{ color: 'white', marginBottom: '20px', opacity: 0.9 }}>
              Plus de 500 experts près de chez vous
            </p>

            {/* Barre de recherche */}
            <div style={{
              background: 'white',
              padding: '12px 16px',
              borderRadius: '30px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              <span style={{ fontSize: '20px', marginRight: '10px', color: '#6b7280' }}>🔍</span>
              <input 
                type="text" 
                placeholder="Rechercher un professionnel..."
                style={{
                  border: 'none',
                  outline: 'none',
                  width: '100%',
                  fontSize: '16px',
                  background: 'transparent'
                }}
              />
            </div>

            {/* Filtres rapides */}
            <div style={{
              display: 'flex',
              gap: '8px',
              overflowX: 'auto',
              marginBottom: '20px',
              paddingBottom: '5px'
            }}>
              {['Tous', 'Agents', 'Diagnostiqueurs', 'Notaires', 'Architectes'].map(f => (
                <button key={f} style={{
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.2)',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: '20px',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}>
                  {f}
                </button>
              ))}
            </div>
            
            {pros.map(p => (
              <div key={p.id} style={{
                background: 'white',
                borderRadius: '15px',
                marginBottom: '16px',
                padding: '15px',
                display: 'flex',
                alignItems: 'center',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                transition: 'transform 0.2s',
                cursor: 'pointer'
              }}>
                <Image 
                  src={p.image} 
                  alt={p.nom}
                  width={60}
                  height={60}
                  style={{
                    borderRadius: '30px',
                    marginRight: '16px',
                    border: '3px solid #3b82f6',
                    objectFit: 'cover'
                  }}
                />
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '4px' }}>{p.nom}</h3>
                  <p style={{ color: '#3b82f6', fontWeight: '500', marginBottom: '2px' }}>{p.metier}</p>
                  <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '2px' }}>📍 {p.ville}</p>
                  <p style={{ color: '#6b7280', fontSize: '13px', marginBottom: '4px' }}>{p.specialite}</p>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <span style={{ color: '#fbbf24', fontSize: '18px', marginRight: '4px' }}>★</span>
                    <span style={{ fontWeight: 'bold', marginRight: '4px' }}>{p.note}</span>
                    <span style={{ color: '#6b7280', fontSize: '13px' }}>({p.avis} avis)</span>
                  </div>
                </div>
                <button style={{
                  background: '#3b82f6',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  color: 'white',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}>
                  Contact
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Barre de navigation en bas */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        justifyContent: 'space-around',
        padding: '12px',
        borderTop: '2px solid #e5e7eb',
        zIndex: 10
      }}>
        {[
          { icon: '🏠', label: 'Accueil' },
          { icon: '🔍', label: 'Recherche' },
          { icon: '❤️', label: 'Favoris' },
          { icon: '👤', label: 'Profil' }
        ].map(item => (
          <button key={item.label} style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#6b7280',
            fontSize: '12px'
          }}>
            <span style={{ fontSize: '24px', marginBottom: '2px' }}>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Assistant IA flottant */}
      <button style={{
        position: 'fixed',
        bottom: '80px',
        right: '16px',
        background: 'linear-gradient(135deg, #f59e0b, #3b82f6)',
        border: 'none',
        width: '60px',
        height: '60px',
        borderRadius: '30px',
        color: 'white',
        fontSize: '30px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 20
      }}>
        🤖
      </button>
    </div>
  );
}