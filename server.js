import Fastify from 'fastify';
import {DatabaseMemory} from './database-memory.js'
import { title } from 'process';
import { request } from 'https';
const server = Fastify();

const database = new DatabaseMemory
server.post('/videos', (request ,reply) => {
  
  const {title,description,duration} = request.body 
  
  database.create({
    title ,
    description,
    duration,
  })

  return reply.status(201).send()



});

server.get('/videos', (request)=> {
  const search =  request.query.search

  const videos = database.list(search)

  return videos  

})


server.put('/videos/:id',(request,reply )=>{
  const videoId = request.params.id
  const {title,description,duration} = request.body 

  database.update(videoId,{
    title,
    description,
    duration,
  })

  return reply.status(204).send()
})

server.delete('/videos/:id',(request,reply)=>{
  const videoId= request.params.id

  database.delete(videoId)

  return reply.status(204).send()

})




server.listen({ port: 8001, host: '0.0.0.0' })
    console.log('Servidor rodando em http://localhost:8001');

   