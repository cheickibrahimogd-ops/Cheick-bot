
import readline from 'readline';

export default async function deployAsPremium() {
    const key = "REMPLACE_PAR_TA_CLE_SECRETE";

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    return new Promise((resolve) => {
        rl.question('Avez-vous un mot de passe administrateur ? (o/n) : ', (response) => {
            response = response.toLowerCase().trim();

            if (response === 'o' || response === 'oui') {
                rl.question('Veuillez saisir votre mot de passe : ', (password) => {
                    rl.close();

                    if (password === key) {
                        console.log('Succès : accès Premium activé.');
                        resolve(true);
                    } else {
                        console.log('Mot de passe incorrect.');
                        resolve(false);
                    }
                });
            } else {
                rl.close();
                console.log('Connexion sans privilèges Premium.');
                resolve(false);
            }
        });
    });
}
