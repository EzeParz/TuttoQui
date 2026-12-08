import {createContext, useContext} from 'react'

//contexto para el modo de luz y modo oscuro
export const ModoDeLuzContext = createContext();

//consumer
export const useModoDeLuz = () => {
    const context = useContext(ModoDeLuzContext);
    if (!context) {
        throw new Error('useModoDeLuz debe usarse dentro de un Provider');
    }
}

//provider
export const ModoDeLuzProvider = ({ children }) => {
    const [modoDeLuz, setModoDeLuz] = useState([]);
    
}

