function convertTemp (value, unit) {
    const u = unit.toUpperCase();
    
    if (u !== 'C' && u !== 'F') return null;
    
    // at this point, u is either 'C' or 'F', so:
    return (u === 'C') ? ((value * 9/5) + 32) : ((value - 32) * 5/9);
}

export { convertTemp };