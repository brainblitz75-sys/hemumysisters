import imgFireworks from '../assets/images/nye_golden_fireworks_1798718179130.jpg';
import imgSparklers from '../assets/images/sparklers_warm_night_1798718178659.jpg';
import imgLanterns from '../assets/images/floating_sky_lanterns_1798718180420.jpg';
import imgCandlelight from '../assets/images/candlelight_golden_table_1798718180516.jpg';
import imgConfetti from '../assets/images/confetti_champagne_glow_1798718179168.jpg';
import imgStarlight from '../assets/images/starlight_horizon_dawn_1798718179598.jpg';

export interface SisterSlide {
  id: number;
  image: string;
  objectPosition: string;
  filter: string;
  title: string;
  message: string;
  tag: string;
}

export const FESTIVAL_IMAGES = [
  imgFireworks,
  imgSparklers,
  imgLanterns,
  imgCandlelight,
  imgConfetti,
  imgStarlight,
];

const CROP_POSITIONS = [
  'center center',
  'left top',
  'right center',
  'center bottom',
  'left bottom',
  'right top',
  'center 30%',
  'center 70%',
  '25% 40%',
  '75% 45%',
];

const LIGHTING_GRADES = [
  'brightness(0.92) contrast(1.06) saturate(1.08)',
  'brightness(0.88) contrast(1.1) sepia(0.18) saturate(1.15)',
  'brightness(0.9) contrast(1.08) hue-rotate(-8deg) saturate(1.12)',
  'brightness(0.86) contrast(1.12) sepia(0.24) saturate(1.05)',
  'brightness(0.94) contrast(1.04) hue-rotate(8deg) saturate(1.08)',
  'brightness(0.85) contrast(1.14) saturate(1.2)',
  'brightness(0.9) contrast(1.05) sepia(0.12) saturate(1.18)',
  'brightness(0.87) contrast(1.1) hue-rotate(-14deg) saturate(1.1)',
];

// 52 pure heartfelt Roman Nepali wish messages for DeDu, respectfully addressing her as "hajur"
const RAW_MESSAGES: Array<{ title: string; message: string; tag: string }> = [
  { title: 'Naya Barsha 2027 ko Shubhakamana 😁', message: 'Pyari DeDu, hajurlai Naya Barsha 2027 ko dherai dherai maya, shanti ra khushi ko shubhakamana. ❤️', tag: 'Shubhakamana' },
  { title: 'Hajur Sabai Bhanda Best Sister Hunuhunchha 🥰', message: 'Ma bolna jandina, galti dherai garchhu, tara hajur jasto ramri ra mayalu sister kasai sanga hudaina. ✨', tag: 'Sacho Kura' },
  { title: 'Ma Kamjor Chhu, Hajur Mahan Hunuhunchha 🙏', message: 'Ma kahile kahi risaunchhu, jiddi hunchhu, kura birsanchhu — tara hajurle sadhai bina gune maafi dinuhunchha. 🤍', tag: 'Maafi ra Maya' },
  { title: 'Hajurko Muskan le Sabai Thik Parchha 😁', message: 'Jati nai thakai ra chinta bhaye pani, hajurko ek muskan le mero purai din ujyalo banauchha. 🌟', tag: 'Khushi' },
  { title: 'Sadhai Maafi Dinubhayeko ma Dhanyabad 🫶', message: 'Mero dherai kami kamjori chha DeDu, tara hajurko man yati thulo chha ki harek galti birsiera maya garnuhunchha. 💕', tag: 'Dhanyabad' },
  { title: 'Hajur Sadhai Safal Hunuhos ✨', message: '2027 ma hajurle chahannubhayeko harek safalta, shanti ra ijjat hajurko kadam chumne chha. 🏆', tag: 'Safalta' },
  { title: 'Mero Sabai Bhanda Surakshit Thau 🏡', message: 'Jati nai thulo bhaye pani, hajur sanga kura garda ghar pharkiyeko jastai sukha lagchha. 💛', tag: 'Apanapan' },
  { title: 'Jiskayeko ma Maafi Pau, DeDu 😄', message: 'Ma kahile kahi hajurlai dherai jiskauchhu, tara hajur hasnu bhayeko dekhda malai sabai bhanda ramro lagchha. 😁', tag: 'Maya' },
  { title: 'Hajur Sochbhanda Dherai Balio Hunuhunchha 💪', message: 'Garo din haru ma pani hajurle kati dhairyata ra himmat dekhaunuhunchha — malai hajur ma garva chha. 🌟', tag: 'Garva' },
  { title: 'Sathi Bhanda Dherai Pyari 💖', message: 'Sathi haru aauchhan janchhan, tara hajur jasto sister paunu mero jindagi ko sabai bhanda thulo bhagya ho. 🥹', tag: 'Bhagya' },
  { title: 'Agi Call Garna Birsanchhu 😔', message: 'Ma kahile kahi suruma message ya call garna birsanchhu, tara yesko matlab hajurlai kam maya garchhu bhanne hoina. ❤️', tag: 'Bachan' },
  { title: '2027 Hajurko Lagi Komal Hos 🌸', message: 'Kam chinta, mitho nindra, shanta bihan ra harek pal ma hajurko chehera ma muskan hos. 😁', tag: 'Aashirwad' },
  { title: 'Ghar ko Ujyalo Nai Hajur Hunuhunchha ✨', message: 'Hajur bina sabai kotha adha lagchha; hajurko maya ra haso le nai sabai thau jiwanta banauchha. 🪔', tag: 'Ujyalo' },
  { title: 'Ma Hajurko Lagi Kati Thik Chhuina 🥺', message: 'Hajur kati samajhdar hunuhunchha, ra ma kati laparbah chhu — tara hajurko maya sadhai sachcha chha. 🤍', tag: 'Vinamra Note' },
  { title: 'Harek Jit Hajurko Naam Hos 🎉', message: 'Hajurle man manai gareko harek mehnat ra sapana yo 2027 ma pura bhaera chahakiyos. 💫', tag: 'Sapana' },
  { title: 'Mero Kura Bujhnubhayeko ma Dhanyabad 🫶', message: 'Arulai mero kura nabujhe pani, hajurle sadhai mero man ko bhawana bujhnuhunchha. 💕', tag: 'Samajhdari' },
  { title: 'Yo Barsha Darayeira Nabasnuhos 🌈', message: 'Thulo sapana dekhnuhos, khulera hasnuhos, ra afno mulya kahile pani kam nasochnuhos. ✨', tag: 'Himmat' },
  { title: 'Mero Harek Galti ma Maafi 🙏', message: 'Kahile kahi mero boli ya maunata le hajurko man dukhaye bhane, dil bata maafi magchhu DeDu. ❤️', tag: 'Dil bata' },
  { title: 'Hajurko Lagi Aakash ko Batti 🏮', message: 'Jastai yi batti haru aakash ma mathi udirachhan, testai hajurko harek ichchha pura hos. ✨', tag: 'Prarthana' },
  { title: 'Sano Pal Pani Khass Banchha ☕', message: 'Chiya khane bela, sano jhagada, rati ko guff — hajur sanga sabai samanya pal yaadgar banchhan. 😁', tag: 'Yaad' },
  { title: 'Ma Chupchap Hajurko Fan Hu 👏', message: 'Ma jor le nabole pani, hajurko harek safalta ma sabai bhanda pahila khushi hune ma nai hu. 💛', tag: 'Saath' },
  { title: 'Shuddha Man ra Balio Mutu 💖', message: 'Sansar jati nai kado bhaye pani, hajurko dayalu ra ujyalo man kahile nabigriyos. 🌸', tag: 'Prarthana' },
  { title: 'Sadhai Hajurlai Nai Chanchhu 🤍', message: 'Sau ota janma ma pani sister channu paryo bhane, ma harek palta hajurlai nai chanchhu DeDu. ❤️', tag: 'Sadhai' },
  { title: '2027 ma Ajhai Dherai Haso 😁', message: 'Yo barsha pani hami pet dukhne gari kamti ma pachaas palta sangai hasne chhau. 😂', tag: 'Haso' },
  { title: 'Hajur Shanti ra Maya ko Hakdar Hunuhunchha 🕊️', message: 'Ma sadhai yehi chahanchhu ki hajur shanta, swastha ra sachcha manchhe haru ko majhama hunuhos. 💛', tag: 'Shanti' },
  { title: 'Dukha Parda Pahilo Yaad Hajurko 🫂', message: 'Malai kasaile judge nagari saath dine bhaneko hajur nai hunuhunchha — thank you so much. 🫶', tag: 'Bharosa' },
  { title: '2026 ko Bojha Yahi Chhodnuhos 🍃', message: 'Aansu, shanka ra thakai sabai purano barsha ma chhodeira halka man le 2027 ma kadam rakhnuhos. ✨', tag: 'Naya Suruwat' },
  { title: 'Hajur Sadhai Paryapta Hunuhunchha 🌻', message: 'Kahile kahi afai ma shanka lagda yaad garnuhos — hajur jasto hunuhunchha, tyahi sabai bhanda sundar ho. 💛', tag: 'Samjhana' },
  { title: 'Shabda Kam, Maya Pura ❤️', message: 'Ma ramro shabda lekhna jandina hola, tara mero man ma hajur prati ko maya 100% sachcha chha. 🥹', tag: 'Dil bata' },
  { title: 'Pataka Bhanda Chahakilo Hajurko Haso 🎆', message: 'Madhyaratri ko pataka pani hajurko sachcha muskan agadi phika lagchha. 😁', tag: 'Chamak' },
  { title: 'Sadhai Surakshit ra Aashirwadit 🙏', message: 'Ramro swasthya, surakshit yatra ra sachcha maya garne manchhe haru sadhai hajur sanga rahun. ✨', tag: 'Aashirwad' },
  { title: 'Hajur Bata Dherai Sikheko Chhu 🌟', message: 'Aru lai kati respect ra daya dekhaunu parchha bhanne kura maile hajur lai herera sikheko hu. 🤍', tag: 'Sammaan' },
  { title: 'Kahile Pani Akelo Hununuhunna 🫶', message: 'Jindagi le garo pareko bela yaad garnuhos — ek message ma ma hajurko saath ma ubhinechhu. 💪', tag: 'Sahara' },
  { title: 'Hamro Mitha Jhagada 😄', message: 'Bina kura ko jhagada bhaye pani, maunata bhanda hajur sanga jiskinu nai dherai ramailo lagchha. 😁', tag: 'Sambandha' },
  { title: 'Sundar Din Haru Aaudai Chhan 🌅', message: '2027 le hajurlai mitho ghama, ramra geet, shanta saanjh ra dherai khushi lyaeos. 🌸', tag: 'Bhabishya' },
  { title: 'Hajurko Dhairyata ko Kadr Chha 🥹', message: 'Ma hajurko dherai pariksha linchhu, tei pani hajurle shanti le samhalnuhunchha — dhanyabad. 🙏', tag: 'Kadr' },
  { title: 'Dabab Bhanda Aaram Jaruri Chha 🌙', message: 'Kahile kahi bistarai uthnuhos ra aaram garnuhos; sabai kura ko bojha eklai boknu pardaina. 💛', tag: 'Aaram' },
  { title: 'Dekhiyeko ra Nadekhiyeko Mehnat 💫', message: 'Kasaile taali nabajayeko hajurko sano mehnat pani thulo chha — maile dekhchhu ra samman garchhu. ✨', tag: 'Garva' },
  { title: 'Jastai Hunuhunchha, Testai Rahanuhos 💖', message: 'Hajurko haso, daya, jiddi swabhav ra sacho man — kasaiko lagi pani nabadalnuhos. 😁', tag: 'Aafnai Pehchan' },
  { title: 'Naya Dhoka Khulne Barsha ✨', message: 'Biteko samaya ma bandha bhayeka harek bato le hajurlai 2027 ma ajhai ramro thau puryayos. 🌟', tag: 'Aasha' },
  { title: 'Mero Sister Bhayekoma Dhanyabad 🫶', message: 'Ek sano shabda, tara sabai bhanda thulo bhawana: mero jindagi ma hunubhayeko ma dhanyabad. ❤️', tag: 'Kritagyata' },
  { title: 'Geet ko Dhoon Ma Maya 🎶', message: 'Yo geet bajda sadhai yaad garnuhos — hajurlai dherai maya garne ek bhai yahin chha. 💛', tag: 'Geet' },
  { title: 'Yo Lata Bhai lai Maafi Dinuhos 🥺', message: 'Ma message dhila garchhu, bolna jandina, galti dherai garchhu — tara hajur paeko ma sabai bhanda dhani hu. 🤍', tag: 'Sacho Kura' },
  { title: 'Keval Ramro Khabar Matra Aawos 🎉', message: '2027 ko harek mahina le hajur ko lagi chitta khushi parne khabar ra aashirwad lyaeos. 🌸', tag: 'Shubh Khabar' },
  { title: 'Hajurko Khushi Sabai Bhanda Agadi ☀️', message: 'Naya barsha ma mero sabai bhanda pahilo prarthana — hajur sadhai shanta ra khushi hunuhos. 😁', tag: 'Prarthana' },
  { title: 'Hamro Bachpanko Haso 😄', message: 'Hami jati thulo bhaye pani, hamro vitra sadhai ghar ma sangai hasne tei duita bachcha rahannechhan. 💫', tag: 'Bachpan' },
  { title: 'Sachcha Maya ra Sammaan 💖', message: 'Hajurlai sadhai testai manchhe haru bhetun jasle hajurko man ko sacho mulya bujhos. 🌹', tag: 'Kamanaharu' },
  { title: 'Pachaas Bhanda Dherai Karan 💌', message: 'Ma pachaas matra lekhna sakeko ho — hajurko gun ra maya lekhne bhaye paanch saye pani pugdaina. ✨', tag: 'Ananta' },
  { title: 'Ajhai Ramro Banne Bachan 🤝', message: '2027 ma ma ramro sunne, dherai samaya dine, ra hajur layak ko ramro bhai banne koshish garnechhu. 🙏', tag: 'Bachan' },
  { title: 'Naya Barsha 2027, DeDu! 😁', message: 'Sabai bhanda best sister hunubhayeko ma dhanyabad. Hajurlai shabda ma nabhetine gari maya garchhu. ❤️', tag: 'Samapan' },
  { title: 'Sadhai Garva Garchhu, Hajur Ma 🌟', message: 'Hajur jaha gayepani, mero man ma sadhai hajur prati ko garva ra prarthana rahirahanchha. 💛', tag: 'Garva' },
  { title: 'Sadhai Safal Hunuhos, DeDu ✨', message: 'Dil bata sadhai yahi shubhakamana — hajur swastha, shanta, khushi ra sadhai safal hunuhos. 😁❤️', tag: 'Safalta' },
];

export const FIFTY_SLIDES: SisterSlide[] = RAW_MESSAGES.map((item, idx) => ({
  id: idx + 1,
  image: FESTIVAL_IMAGES[idx % FESTIVAL_IMAGES.length],
  objectPosition: CROP_POSITIONS[idx % CROP_POSITIONS.length],
  filter: LIGHTING_GRADES[idx % LIGHTING_GRADES.length],
  title: item.title,
  message: item.message,
  tag: item.tag,
}));

export const ROMAN_NEPALI_BLESSINGS: string[] = [
  'Hajurko harek bihan shanti ra muskan le suru hos, DeDu. 😁',
  '2027 ma hajurle sochbhanda pani thulo safalta paunuhos. ✨',
  'Sadhai swastha, khushi ra tension-free rahanuhos hajur. 🌸',
  'Mero prarthana sadhai hajurko suraksha ra khushi ko lagi chha. 🙏',
  'Hajur jasto dayalu man sadhai ujyalai ujyalo baira hos. 💛',
  'Harek garo bato ma hajurlai sajilo ra safal rasta milos. 🌟',
  'Kasaiko najar nalagos, hajurko haso sadhai chamki rahos. 😁❤️',
  'Hajurko ghar ra man ma sadhai shanti ra maya basos. 🕊️',
  'Jati mehnat garnuhunchha, tyo bhanda double safalta milos. 🏆',
  'Mero galti haru birsiera sadhai yasari nai maya dinuhos. 🫶',
  'Naya barsha 2027 hajurko jindagi ko sabai bhanda ramro barsha banos. 🎉',
  'Sadhai muskuraunu hos DeDu — hajurko haso sabai bhanda pyaro chha. 🥰',
];

// Relative paths so GitHub Pages subpath hosting works seamlessly
export const BACKGROUND_SONG_URL =
  './assets/aistudio/Kudmayi_X_Zaalima_Full_Version_Instagram_Viral_Song_Mashup_478586ee.mp3';

export const LOVE_EMOJIS_VIDEO_URL = './assets/love_emojis_loop.mp4';
