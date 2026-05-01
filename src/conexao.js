import mongoose from 'mongoose'

import dns from "dns"

dns.setDefaultResultOrder("ipv4first")

dns.setServers(["8.8.8.8", "8.8.4.4"])
 

const endereco = 
    "mongodb+srv://pedromiguelsettijesus_db_user:23119577@cluster0.rx2iqjx.mongodb.net/aula5?retryWrites=true&w=majority&appName=Cluster0"
await mongoose.connect(endereco)

console.log('conectado!!!')

mongoose.Promise = global.Promise

