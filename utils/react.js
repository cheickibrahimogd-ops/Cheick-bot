

export default async function react(client, message){

    const sleep = ms => new Promise(r => setTimeout(r, ms))

    const remoteJid = message?.key.remoteJid;

    await client.sendMessage(remoteJid,

        {
            react: {
                texte : '🎯',

                clé : message.key
            }
        }

    )

    attendre sleep(1000)

    await client.sendMessage(remoteJid,

        {
            react: {
                texte : '⚡',

                clé : message.key
            }
        }

    )
    attendre sleep(1000)

     await client.sendMessage(remoteJid, {
     réagir : { supprimer : vrai,
     clé : message.key }
  })

}