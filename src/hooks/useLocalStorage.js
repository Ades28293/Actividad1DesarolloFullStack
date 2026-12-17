
import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue) {

    // Recuperar el valor almacenado al inicializar el estado
    const [value, setValue] = useState(() => {

        try {

            const storedValue = localStorage.getItem(key);

            return storedValue !== null
                ? JSON.parse(storedValue)
                : initialValue;

        } catch (error) {

            console.warn(
                'Error al recuperar datos de localStorage:',
                error
            );

            return initialValue;
        }
    });

    // Guardar el valor cuando se modifica
    useEffect(() => {

        try {

            localStorage.setItem(
                key,
                JSON.stringify(value)
            );

        } catch (error) {

            console.warn(
                'Error al guardar datos en localStorage:',
                error
            );
        }

    }, [key, value]);

    return [value, setValue];
}

export default useLocalStorage;
