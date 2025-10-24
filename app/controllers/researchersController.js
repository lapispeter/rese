const ResearchersController={
 index: (req, res) =>{
        res.json({
            crud:"read",
            name:"Lapis Péter, IIE, 2025-10-23",
            success:true})
    },
    store: (req, res) =>{
       res.json({
            crud:"create",
            name:"Lapis Péter, IIE, 2025-10-23",
            success:true})
    },
    update: (req, res) =>{
        res.json({
            crud:"update",
            name:"Lapis Péter, IIE, 2025-10-23",
            success:true})
    },
    destroy: (req, res) =>{
        res.json({
            crud:"delete",
            name:"Lapis Péter, IIE, 2025-10-23",
            success:true})
    }
}
export default ResearchersController