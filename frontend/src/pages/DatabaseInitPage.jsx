import React from 'react';
import DatabaseInitializer from '../components/DatabaseInitializer';

const DatabaseInitPage = () => {
    return (
        <div style={styles.page}>
            <div style={styles.header}>
                <h1 style={styles.pageTitle}>Food Delivery Database Management</h1>
                <p style={styles.pageDescription}>
                    Manage your database by initializing it with frontend assets data
                </p>
            </div>
            
            <DatabaseInitializer />
            
            <div style={styles.footer}>
                <h3>API Endpoints Available:</h3>
                <ul style={styles.endpointList}>
                    <li><strong>GET</strong> /api/data/status - Check database status</li>
                    <li><strong>DELETE</strong> /api/data/clear - Clear all data</li>
                    <li><strong>POST</strong> /api/categories - Add category</li>
                    <li><strong>GET</strong> /api/categories - Get all categories</li>
                    <li><strong>POST</strong> /api/food/add - Add food item</li>
                    <li><strong>GET</strong> /api/food/list - Get all food items</li>
                    <li><strong>GET</strong> /api/food/category/{'{category}'} - Get food by category</li>
                </ul>
            </div>
        </div>
    );
};

const styles = {
    page: {
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        padding: '20px'
    },
    header: {
        textAlign: 'center',
        marginBottom: '40px'
    },
    pageTitle: {
        color: '#333',
        marginBottom: '10px',
        fontSize: '2.5rem'
    },
    pageDescription: {
        color: '#666',
        fontSize: '1.1rem',
        maxWidth: '600px',
        margin: '0 auto'
    },
    footer: {
        maxWidth: '800px',
        margin: '40px auto 0',
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    endpointList: {
        listStyle: 'none',
        padding: 0,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '10px'
    }
};

export default DatabaseInitPage; 