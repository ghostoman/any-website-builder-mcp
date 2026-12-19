#!/usr/bin/env node
// Any Website Builder MCP: stdio bridge for clients that cannot connect to a remote
// (Streamable HTTP) server directly. It forwards each JSON-RPC message to
// https://anywebsitebuilder.app/mcp and nothing else. The destination is fixed and
// redirects are rejected, so your key can never follow an untrusted URL.
// Usage: AWB_MCP_TOKEN=awb_mcp_... npx -y github:ghostoman/any-website-builder-mcp
// Without a key the bridge still lists tools and answers get_pricing.
import {createInterface} from 'node:readline'
import {pathToFileURL} from 'node:url'

const endpoint='https://anywebsitebuilder.app/mcp'
const failure=(id,code,message)=>({jsonrpc:'2.0',id,error:{code,message}})
const encode=value=>/^[!-~](?:[ -~]*[!-~])?$/.test(value)&&!value.startsWith('=?base64?')
  ?value:'=?base64?'+Buffer.from(value).toString('base64')+'?='

export async function relay(message,token,signal,transport=fetch){
  if(!message||typeof message.method!=='string'||message.jsonrpc!=='2.0')return failure(null,-32600,'Invalid request.')
  const {params,method,id}=message
  const version=params?._meta?.['io.modelcontextprotocol/protocolVersion']
  const headers={'Content-Type':'application/json',Accept:'application/json, text/event-stream',...(token?{Authorization:'Bearer '+token}:{})}
  if(version){
    headers['Mcp-Protocol-Version']=version
    headers['Mcp-Method']=method
    const name=method==='resources/read'?params?.uri:method==='tools/call'||method==='prompts/get'?params?.name:undefined
    if(typeof name==='string')headers['Mcp-Name']=encode(name)
  }
  try{
    const res=await transport(endpoint,{method:'POST',headers,redirect:'error',signal,body:JSON.stringify(message)})
    if(id===undefined)return
    const data=await res.json()
    if(data?.jsonrpc==='2.0'&&(data.id===id||data.error))return {...data,id}
  }catch{
    if(id===undefined||signal?.aborted)return
  }
  return failure(id,-32603,'Connection failed. Check the project list before retrying any changes.')
}

async function run(){
  const token=(process.env.AWB_MCP_TOKEN||'').trim()
  if(token&&!/^awb_mcp_[a-f0-9]{40}\.[\w-]{43}$/.test(token)){
    console.error('AWB_MCP_TOKEN does not look like an Any Website Builder key (awb_mcp_...). Create one at https://anywebsitebuilder.app → Account → Plan → MCP.')
    process.exitCode=1
    return
  }
  if(!token)console.error('No AWB_MCP_TOKEN set: tools are listed and get_pricing works; other tools will ask for a free key.')
  const send=data=>{if(data)process.stdout.write(JSON.stringify(data)+'\n')}
  const pending=new Map()
  const input=createInterface({input:process.stdin,crlfDelay:Infinity,terminal:false})
  for await(const line of input){
    if(!line.trim())continue
    let message
    try{message=JSON.parse(line.replace(/^\uFEFF/,''))}catch{send(failure(null,-32700,'Invalid JSON.'));continue}
    if(message?.method==='notifications/cancelled'){
      pending.get(message.params?.requestId)?.abort()
      continue
    }
    const id=message?.id
    if(id===undefined&&typeof message?.method==='string'&&message.method.startsWith('notifications/'))continue
    if(pending.size>=8||pending.has(id)){
      send(failure(id,-32600,'Check outstanding requests before continuing.'))
      continue
    }
    const controller=new AbortController()
    pending.set(id,controller)
    void relay(message,token,controller.signal)
      .then(result=>{if(!controller.signal.aborted)send(result)})
      .catch(()=>send(failure(id,-32600,'Invalid request.')))
      .finally(()=>pending.delete(id))
  }
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await run()
