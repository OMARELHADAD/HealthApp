const API_URL = 'http://127.0.0.1:8000';

export const predictDisease = async (symptoms) => {
    try {
        const response = await fetch(`${API_URL}/predict`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ symptoms }),
        });
        return await response.json();
    } catch (error) {
        console.error('Error predicting disease:', error);
        return { success: false, error: error.message };
    }
};

export const assessCovidRisk = async (data) => {
    try {
        const response = await fetch(`${API_URL}/covid/assess`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        return await response.json();
    } catch (error) {
        console.error('Error assessing COVID risk:', error);
        return { success: false, error: error.message };
    }
};
