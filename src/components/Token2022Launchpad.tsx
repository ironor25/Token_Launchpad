import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { TYPE_SIZE,LENGTH_SIZE, 
        ExtensionType, 
        getMintLen, 
        TOKEN_2022_PROGRAM_ID, 
        createInitializeMetadataPointerInstruction, 
        createInitializeMintInstruction,
        mintTo,
        createMintToInstruction,
        createAssociatedTokenAccount,
        createAssociatedTokenAccountInstruction,
        getAssociatedTokenAddressSync,
        ASSOCIATED_TOKEN_PROGRAM_ID} from "@solana/spl-token";
import { Keypair, PublicKey, SystemProgram, Transaction } from "@solana/web3.js";
import {createInitializeInstruction, pack, type TokenMetadata} from "@solana/spl-token-metadata"
import { useState } from "react";



export function Token2022Launchpad() {
    const wallet  = useWallet();
    const {connection} = useConnection();
    const mintAccount = Keypair.generate()
    const [decimal , setDecimal]= useState(6)
    const [supply, setSupply] = useState<number|bigint>(10000)
    const [metadata, setMetadata] = useState<TokenMetadata>({
          mint: mintAccount.publicKey,
          name: "",
          symbol: "",
          uri: "",
          additionalMetadata:[],
          }
    )

    async function createToken() {
     if(!wallet.publicKey || !metadata) return
    
     const metadata_Len = pack(metadata).length
     const metadata_Extension_Len = TYPE_SIZE+LENGTH_SIZE

     const basic_account_Len = getMintLen([
        ExtensionType.MetadataPointer]
     )
     
     const lamports = await connection.getMinimumBalanceForRentExemption(
        basic_account_Len+metadata_Extension_Len+metadata_Len
     )

     
     const createMintAccount =  new Transaction().add(
          SystemProgram.createAccount({
               fromPubkey: wallet.publicKey,
               newAccountPubkey: mintAccount.publicKey,
               space: basic_account_Len,
               lamports,
               programId :TOKEN_2022_PROGRAM_ID,
               
          }),
     );

     const initialiseMetadataPointer = createInitializeMetadataPointerInstruction(
        mintAccount.publicKey,
        wallet.publicKey,
        mintAccount.publicKey,
        TOKEN_2022_PROGRAM_ID
     )

     const initialiseMint = createInitializeMintInstruction(
        mintAccount.publicKey,
        decimal,
        wallet.publicKey,
        wallet.publicKey,
        TOKEN_2022_PROGRAM_ID
     )

     const initialiseMetadata = createInitializeInstruction({
            programId:TOKEN_2022_PROGRAM_ID,
            mint: mintAccount.publicKey,
            metadata: mintAccount.publicKey,
            mintAuthority: wallet.publicKey,
            updateAuthority:wallet.publicKey,
            name: metadata.name,
            symbol: metadata.symbol,
            uri: metadata.uri,

     }
     //"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7xa4BSgZn0KINI5Wij3siKOvz269_J-onRg&s"      
     )
     const associatedTokenAccount = getAssociatedTokenAddressSync(
          mintAccount.publicKey,
          wallet.publicKey,
          true,
          TOKEN_2022_PROGRAM_ID,
          ASSOCIATED_TOKEN_PROGRAM_ID
     )
     const createATAaccount = createAssociatedTokenAccountInstruction(
          wallet.publicKey,
          associatedTokenAccount,
          wallet.publicKey,
          mintAccount.publicKey,
          TOKEN_2022_PROGRAM_ID,
          ASSOCIATED_TOKEN_PROGRAM_ID
     )
     const initialiseMintToken = createMintToInstruction(
          mintAccount.publicKey,
          associatedTokenAccount,
          wallet.publicKey,
          supply,
          [],
          TOKEN_2022_PROGRAM_ID
     )
     const transaction = new Transaction().add(
        createMintAccount,
        initialiseMetadataPointer,
        initialiseMint,
        initialiseMetadata,
        createATAaccount,
        initialiseMintToken

    )
    const {blockhash,lastValidBlockHeight} = await connection.getLatestBlockhash();
    transaction.feePayer = wallet.publicKey
    transaction.recentBlockhash = blockhash
    transaction.partialSign(mintAccount)
    
    const  signature  = await wallet.sendTransaction(transaction,connection)
    const confirmation_transaction = await connection.confirmTransaction({blockhash,lastValidBlockHeight,signature})
    if(confirmation_transaction) return alert("Token Minted successfully.X>")
    alert("Token mint failed!")
    }
    
    

    return(
    <div className="flex justify-center items-center h-full">
        
        <div className="flex flex-col justify-center items-center border-2 border-pink-400 w-1/2 h-1/2 p-2 mt-2 rounded-xl">
           <div className="flex w-full p-2">
                <div className="h-1/3 w-1/2" > 
                <input placeholder="Name of the token" className= "border-2 border-pink-400 rounded-xl p-2 w-xs"
               onChange={(e)=>{
                    setMetadata({...metadata,name:e.target.value})
               }}
                ></input>
                </div>
                <div className="h-1/3 w-1/2" >
                <input placeholder="Symbol" className= "border-2 border-pink-400 rounded-xl p-2 w-xs"
                onChange={(e)=>{
                    setMetadata({...metadata,symbol:e.target.value})
               }}></input>
                </div>
           </div>
           <div className="flex w-full p-2">
                <div className="h-1/3 w-1/2">
                <input placeholder="Decimals" className= "border-2 border-pink-400 rounded-xl p-2 w-xs"
                onChange={(e)=>{
                    setDecimal(Number(e.target.value))
               }}></input>
                </div>
                <div className="h-1/3 w-1/2">
                <input placeholder="Supply" className= "border-2 border-pink-400 rounded-xl p-2 w-xs"
                onChange={(e)=>{
                    setSupply(Number(e.target.value))
               }}
                ></input>
                </div>
           </div>
           <div className="flex w-full p-2">  
                <div className="h-1/3 w-1/2">
                <input  className= "border-2 border-pink-400 rounded-xl p-2 w-xs"
                onChange={(e)=>{
                    setMetadata({...metadata,uri:e.target.value})
               }}
                ></input>
                </div>
                <div className="h-1/3 w-1/2">
                <input placeholder="Token Description" className= "border-2 border-pink-400 rounded-xl p-2 w-xs"
                onChange={(e)=>{
                    setMetadata({...metadata,additionalMetadata:[["Description",e.target.value]]})
               }}
                ></input>
                </div>
           </div>

           <div>
            <button className= "border-2 border-white bg-blue-200 p-2 rounded-xl w-3xs mt-5 hover:bg-blue-400 cursor-pointer" onClick={()=> 
            createToken()
            
            }>Create</button>
           </div>
        </div>   

    </div>
    )
}