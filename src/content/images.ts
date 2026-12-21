/**
 * Foto Unsplash verificate (HTTP 200 + soggetto controllato).
 * Usare solo questi URL. next/image applica dimensioni e qualità.
 */
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80`;

export const images = {
  // Hero (scure, orizzontali)
  heroDeadlift: u("1605296867304-46d5465a13f1"), // atleta in stacco, sfondo nero
  heroRopes: u("1599058917212-d750089bc07e"), // donna con battle rope in uno spazio industriale
  heroPower: u("1554344728-77cf90d9ed26"), // uomo a braccia aperte in palestra buia

  // Intro
  introCoach: u("1567013127542-490d757e51fc"), // uomo che si allena in palestra con rack rossi

  // Statistiche (sfondo)
  statsBg: u("1534438327276-14e5300c3a48"), // sala pesi con manubri in fila

  // Programmi
  programForza: u("1517836357463-d25dfeac3438"), // bilanciere e dischi, close-up
  programCrossfit: u("1541534741688-6078c6bfb5c5"), // donna che spinge il bilanciere sopra la testa
  programEquilibrio: u("1599447421416-3414500d18a5"), // donna in posizione di equilibrio sul tappetino
  programCardio: u("1552674605-db6ffd4facb5"), // corridori in controluce
  programMeditazione: u("1506126613408-eca07ce68773"), // persona in meditazione al tramonto

  // Blocco media
  mediaGym: u("1540497077202-7c8a3999166f"), // sala attrezzi luminosa
  mediaLift: u("1574680096145-d05b474e2155"), // donna con bilanciere sulle spalle, b/n
  mediaClass: u("1518611012118-696072aa579a"), // lezione di gruppo su tappetini

  // Metodo (sfondo)
  methodBg: u("1526506118085-60ce8714f8c5"), // schiena di atleta, b/n

  // Trainer (ritratti in palestra)
  trainerMarco: u("1611672585731-fa10603fb9e0"), // uomo con cuffie e manubri
  trainerGiulia: u("1548690312-e3b507d8c110"), // donna con corda sulle spalle
  trainerLuca: u("1581009146145-b5ef050c2e1e"), // uomo che esegue un curl

  // Avatar testimonial
  avatar1: u("1494790108377-be9c29b29330"), // donna sorridente
  avatar2: u("1507003211169-0a1dd7228f2d"), // uomo con barba
  avatar3: u("1438761681033-6461ffad8d80"), // donna, ritratto
  avatar4: u("1500648767791-00dcc994a43e"), // uomo, ritratto
} as const;
