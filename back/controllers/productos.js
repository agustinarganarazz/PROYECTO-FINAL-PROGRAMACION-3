const {connection}= require('../database/config')

const ver=(req,res)=>{
    connection.query('SELECT*FROM Producto',
    (error,results)=>{
        if(error)throw error
        res.json(results)
    })
}


// orm connection.find(buscoalgo)

const crear=(req,res)=>{
    connection.query('INSERT INTO Producto SET ?',
    {
        idProducto:req.body.idProducto,
        idCategoria:req.body.idCategoria,
        nombreProducto:req.body.nombreProducto,
        talleProducto:req.body.talleProducto,
        precioProducto:req.body.precioProducto
    },
    (error,results)=>{
        if(error)throw error
        res.json(results)
    })
}


const editar = (req,res)=>{
    const idProducto=req.params.idProducto
    const {idCategoria,nombreProducto,talleProducto,precioProducto}=req.body
    connection.query(`UPDATE Producto SET
                                        idCategoria='${idCategoria}',
                                        nombreProducto='${nombreProducto}',
                                        talleProducto='${talleProducto}',
                                        precioProducto='${precioProducto}'
                                        
                                        WHERE idProducto =${idProducto}`,
                                        
                                        (error,results)=>{
                                            if(error)throw error
                                            res.json('producto actualizado')
                                        })
}


const eliminar=(req,res)=>{
    const idProducto=req.params.idProducto
    connection.query('DELETE FROM Producto WHERE idProducto='+ idProducto,
    (error,results)=>{
        if(error)throw error
        res.json('registro eliminado')
    })
}

module.exports= {ver,crear,editar,eliminar}