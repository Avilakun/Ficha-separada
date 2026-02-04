import { NenType, AttributeKey } from './types';
import { CLASSES } from './constants';

export const generateId = () => Math.random().toString(36).substr(2, 9);

export const getMod = (val: number) => Math.floor((val - 10) / 2);

export const getModStr = (val: number) => {
    const mod = getMod(val);
    return mod >= 0 ? `+${mod}` : `${mod}`;
};

export const getProficiencyBonus = (level: number) => Math.max(2, Math.floor((level - 1) / 4) + 2);

export const getNenChartData = (selectedId: NenType) => {
    // Standard HxH Nen Hexagon Logic
    // Adjacent: 80%, Next: 60%, Opposite: 40%
    // Specialization is 0% for non-adjacents usually, but for chart visualization we stick to the standard polygon
    
    const types: NenType[] = ['INTENSIFICAÇÃO', 'TRANSFORMAÇÃO', 'MATERIALIZAÇÃO', 'ESPECIALIZAÇÃO', 'MANIPULAÇÃO', 'EMISSÃO'];
    // Reorder based on chart circle (Enhancer at top/right)
    
    const selectedIndex = types.indexOf(selectedId);
    
    return types.map((type, index) => {
        let diff = Math.abs(index - selectedIndex);
        if (diff > 3) diff = 6 - diff;
        
        let val = 0;
        if (diff === 0) val = 100;
        else if (diff === 1) val = 80;
        else if (diff === 2) val = 60;
        else if (diff === 3) val = 40;

        // Specialization rules (hard 0% if not Main or Adjacent)
        if (type === 'ESPECIALIZAÇÃO' && diff !== 0) {
            if (selectedId === 'MATERIALIZAÇÃO' || selectedId === 'MANIPULAÇÃO') val = 1; // 1% to show tiny connection
            else val = 0;
        }

        return {
            subject: type,
            A: val,
            fullMark: 100
        };
    });
};

export const rollDie = (sides: number = 20) => Math.floor(Math.random() * sides) + 1;