function initNexus() {
    const container = document.getElementById('navigator-stage');
    
    const nodes = new vis.DataSet([
        // THE QUAD CORE
        { id: 'ep', label: "EPSTEIN CORE", shape: 'diamond', color: '#000', font: {color: '#fff'}, size: 55, title: "Source of the foundational asset pool." },
        { id: 'gm', label: "MAXWELL", shape: 'octagon', color: '#1a1a1a', size: 45, title: "Primary Social Kinetic. Gateway to the British Elite." },
        { id: 'ae', label: "ANDREW (ENVOY)", color: '#27ae60', size: 42, title: "The Diplomatic Vector. Providing international cover." },
        { id: 'pm', label: "MANDELSON", color: '#8e44ad', size: 42, title: "Strategic Architect. Connecting finance to power." },
        { id: 'jc', label: "JEREMY", color: '#c0392b', size: 42, title: "Administrative Anchor. Party-level oversight." },

        // THE TRAVERSED SATELLITES
        { id: 'bank', label: "Financial Hubs", color: '#34495e', size: 25, title: "Offshore vehicles and private banking filaments." },
        { id: 'facil', label: "The Facilitators", color: '#7f8c8d', size: 25, title: "Legal and PR reputation management nodes." },
        { id: 'court', label: "The Courtiers", color: '#f1c40f', size: 25, title: "Palace and Diplomatic staff managing proximity." },
        { id: 'app', label: "The Apparatchiks", color: '#d35400', size: 25, title: "Legislative figures facilitating the blind-eye protocol." }
    ]);

    const edges = new vis.DataSet([
        // THE RED LINES OF INFLUENCE
        { from: 'ep', to: 'gm', width: 15, color: '#c0392b', label: 'CORE' },
        { from: 'gm', to: 'ae', width: 12, color: '#e74c3c', label: 'SOCIAL GATE' },
        { from: 'ae', to: 'pm', width: 10, color: '#e74c3c', label: 'STRATEGIC' },
        { from: 'pm', to: 'jc', width: 8, color: '#e74c3c', label: 'ADMIN' },
        
        // THE OUTWARD FILAMENTS
        { from: 'pm', to: 'bank', width: 4, color: '#bdc3c7', dashes: true },
        { from: 'gm', to: 'facil', width: 4, color: '#bdc3c7', dashes: true },
        { from: 'ae', to: 'court', width: 4, color: '#bdc3c7', dashes: true },
        { from: 'jc', to: 'app', width: 4, color: '#bdc3c7', dashes: true }
    ]);

    const options = {
        nodes: { font: { face: 'Courier New' }, borderWidth: 2, shadow: true },
        edges: { arrows: 'to', smooth: { type: 'continuous' } },
        physics: { solver: 'forceAtlas2Based', forceAtlas2Based: { gravitationalConstant: -150 } },
        interaction: { hover: true }
    };

    new vis.Network(container, { nodes, edges }, options);
}
function initNexus() {
    const container = document.getElementById('navigator-stage');
    
    const nodes = new vis.DataSet([
        // THE QUAD CORE
        { id: 'ep', label: "EPSTEIN CORE", shape: 'diamond', color: '#000', font: {color: '#fff'}, size: 55, title: "Source of the foundational asset pool." },
        { id: 'gm', label: "MAXWELL", shape: 'octagon', color: '#1a1a1a', size: 45, title: "Primary Social Kinetic. Gateway to the British Elite." },
        { id: 'ae', label: "ANDREW (ENVOY)", color: '#27ae60', size: 42, title: "The Diplomatic Vector. Providing international cover." },
        { id: 'pm', label: "MANDELSON", color: '#8e44ad', size: 42, title: "Strategic Architect. Connecting finance to power." },
        { id: 'jc', label: "JEREMY", color: '#c0392b', size: 42, title: "Administrative Anchor. Party-level oversight." },

        // THE TRAVERSED SATELLITES
        { id: 'bank', label: "Financial Hubs", color: '#34495e', size: 25, title: "Offshore vehicles and private banking filaments." },
        { id: 'facil', label: "The Facilitators", color: '#7f8c8d', size: 25, title: "Legal and PR reputation management nodes." },
        { id: 'court', label: "The Courtiers", color: '#f1c40f', size: 25, title: "Palace and Diplomatic staff managing proximity." },
        { id: 'app', label: "The Apparatchiks", color: '#d35400', size: 25, title: "Legislative figures facilitating the blind-eye protocol." }
    ]);

    const edges = new vis.DataSet([
        // THE RED LINES OF INFLUENCE
        { from: 'ep', to: 'gm', width: 15, color: '#c0392b', label: 'CORE' },
        { from: 'gm', to: 'ae', width: 12, color: '#e74c3c', label: 'SOCIAL GATE' },
        { from: 'ae', to: 'pm', width: 10, color: '#e74c3c', label: 'STRATEGIC' },
        { from: 'pm', to: 'jc', width: 8, color: '#e74c3c', label: 'ADMIN' },
        
        // THE OUTWARD FILAMENTS
        { from: 'pm', to: 'bank', width: 4, color: '#bdc3c7', dashes: true },
        { from: 'gm', to: 'facil', width: 4, color: '#bdc3c7', dashes: true },
        { from: 'ae', to: 'court', width: 4, color: '#bdc3c7', dashes: true },
        { from: 'jc', to: 'app', width: 4, color: '#bdc3c7', dashes: true }
    ]);

    const options = {
        nodes: { font: { face: 'Courier New' }, borderWidth: 2, shadow: true },
        edges: { arrows: 'to', smooth: { type: 'continuous' } },
        physics: { solver: 'forceAtlas2Based', forceAtlas2Based: { gravitationalConstant: -150 } },
        interaction: { hover: true }
    };

    new vis.Network(container, { nodes, edges }, options);
}
