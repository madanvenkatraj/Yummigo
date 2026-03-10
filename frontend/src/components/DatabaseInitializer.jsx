import React, { useState } from 'react';
import databaseInitializer from '../utils/databaseInitializer';

const DatabaseInitializer = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState(null);
    const [error, setError] = useState(null);
    const [databaseStatus, setDatabaseStatus] = useState(null);

    const handleInitializeDatabase = async () => {
        setIsLoading(true);
        setError(null);
        setStatus(null);

        try {
            const result = await databaseInitializer.initializeDatabase();
            
            if (result.success) {
                setStatus({
                    type: 'success',
                    message: result.message,
                    categoriesAdded: result.categoriesAdded,
                    foodItemsAdded: result.foodItemsAdded
                });
            } else {
                setError(result.message);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCheckStatus = async () => {
        try {
            const result = await databaseInitializer.checkDatabaseStatus();
            setDatabaseStatus(result);
        } catch (err) {
            setError(err.message);
        }
    };

    const handleClearData = async () => {
        if (window.confirm('Are you sure you want to clear all data from the database?')) {
            setIsLoading(true);
            try {
                const response = await fetch('http://localhost:8081/api/data/clear', {
                    method: 'DELETE'
                });
                const result = await response.json();
                
                if (result.success) {
                    setStatus({
                        type: 'success',
                        message: 'Database cleared successfully'
                    });
                    setDatabaseStatus(null);
                } else {
                    setError(result.message);
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        }
    };

    return (
        <div className="database-initializer" style={styles.container}>
            <h2 style={styles.title}>Database Initializer</h2>
            <p style={styles.description}>
                Initialize the database with categories and food items from frontend assets.
            </p>

            <div style={styles.buttonGroup}>
                <button
                    onClick={handleInitializeDatabase}
                    disabled={isLoading}
                    style={{
                        ...styles.button,
                        ...styles.primaryButton,
                        ...(isLoading && styles.disabledButton)
                    }}
                >
                    {isLoading ? 'Initializing...' : 'Initialize Database'}
                </button>

                <button
                    onClick={handleCheckStatus}
                    disabled={isLoading}
                    style={{
                        ...styles.button,
                        ...styles.secondaryButton,
                        ...(isLoading && styles.disabledButton)
                    }}
                >
                    Check Status
                </button>

                <button
                    onClick={handleClearData}
                    disabled={isLoading}
                    style={{
                        ...styles.button,
                        ...styles.dangerButton,
                        ...(isLoading && styles.disabledButton)
                    }}
                >
                    Clear All Data
                </button>
            </div>

            {error && (
                <div style={styles.error}>
                    <strong>Error:</strong> {error}
                </div>
            )}

            {status && (
                <div style={{
                    ...styles.message,
                    ...(status.type === 'success' ? styles.success : styles.error)
                }}>
                    <strong>{status.type === 'success' ? 'Success:' : 'Error:'}</strong> {status.message}
                    {status.categoriesAdded && (
                        <div>Categories added: {status.categoriesAdded}</div>
                    )}
                    {status.foodItemsAdded && (
                        <div>Food items added: {status.foodItemsAdded}</div>
                    )}
                </div>
            )}

            {databaseStatus && (
                <div style={styles.statusCard}>
                    <h3>Database Status</h3>
                    <div style={styles.statusGrid}>
                        <div style={styles.statusItem}>
                            <strong>Categories:</strong> {databaseStatus.categoryCount}
                        </div>
                        <div style={styles.statusItem}>
                            <strong>Food Items:</strong> {databaseStatus.foodCount}
                        </div>
                        <div style={styles.statusItem}>
                            <strong>Has Frontend Data:</strong> {databaseStatus.hasFrontendData ? 'Yes' : 'No'}
                        </div>
                    </div>
                </div>
            )}

            <div style={styles.info}>
                <h4>What this does:</h4>
                <ul>
                    <li>Clears existing data from the database</li>
                    <li>Adds 8 categories with images (Salad, Rolls, Deserts, etc.)</li>
                    <li>Adds 32 food items (4 per category)</li>
                    <li>All data comes from frontend assets.js file</li>
                </ul>
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '800px',
        margin: '0 auto',
        padding: '20px',
        fontFamily: 'Arial, sans-serif'
    },
    title: {
        color: '#333',
        textAlign: 'center',
        marginBottom: '10px'
    },
    description: {
        textAlign: 'center',
        color: '#666',
        marginBottom: '30px'
    },
    buttonGroup: {
        display: 'flex',
        gap: '10px',
        justifyContent: 'center',
        marginBottom: '20px',
        flexWrap: 'wrap'
    },
    button: {
        padding: '12px 24px',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: 'bold',
        transition: 'all 0.3s ease'
    },
    primaryButton: {
        backgroundColor: '#007bff',
        color: 'white'
    },
    secondaryButton: {
        backgroundColor: '#6c757d',
        color: 'white'
    },
    dangerButton: {
        backgroundColor: '#dc3545',
        color: 'white'
    },
    disabledButton: {
        opacity: 0.6,
        cursor: 'not-allowed'
    },
    error: {
        backgroundColor: '#f8d7da',
        color: '#721c24',
        padding: '12px',
        borderRadius: '6px',
        marginBottom: '20px',
        border: '1px solid #f5c6cb'
    },
    message: {
        padding: '12px',
        borderRadius: '6px',
        marginBottom: '20px',
        border: '1px solid'
    },
    success: {
        backgroundColor: '#d4edda',
        color: '#155724',
        borderColor: '#c3e6cb'
    },
    statusCard: {
        backgroundColor: '#f8f9fa',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '20px',
        border: '1px solid #dee2e6'
    },
    statusGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '15px',
        marginTop: '15px'
    },
    statusItem: {
        padding: '10px',
        backgroundColor: 'white',
        borderRadius: '4px',
        border: '1px solid #dee2e6'
    },
    info: {
        backgroundColor: '#e7f3ff',
        padding: '20px',
        borderRadius: '8px',
        border: '1px solid #b3d9ff'
    }
};

export default DatabaseInitializer; 