/* XD Learn: cartoon grammar lessons. A teacher explains each point at a chalkboard, then a 5-question check.
   Step: [board, what the teacher says (English, read aloud), Thai explanation, pose?]
   Board: lines split by |, *x* yellow, ~x~ red crossed out, ^x^ blue.
   Quiz: [sentence with ___, [correct, wrong, wrong], Thai reason]. */
(function () {
const LV = [
  ['A1', 'มือใหม่', 'Beginner', 'เริ่มจากศูนย์: Verb to be, do/does, คำพื้นฐาน'],
  ['A2', 'พื้นฐาน', 'Elementary', 'อดีต อนาคต การเปรียบเทียบ ใช้คุยในชีวิตประจำวัน'],
  ['B1', 'ปานกลาง', 'Intermediate', 'Present perfect, if, passive ใช้ในงานและการเดินทาง'],
  ['B2', 'กลาง-สูง', 'Upper-intermediate', 'สมมติ เล่าคำพูด คาดเดา ใช้ได้คล่อง'],
  ['C1', 'เก่ง', 'Advanced', 'โครงสร้างระดับสูง ภาษาเขียนและทางการ'],
];
const G = [];
const L = (lv, id, emo, th, en, steps, quiz) => G.push({ lv, id, emo, th, en, steps, quiz });

/* ======================= A1 ======================= */
L('A1', 'be', '🙋', 'Verb to be: am / is / are', 'Verb to be: am, is, are', [
  ['Verb to be|*am · is · are*', 'Hello, everyone! Today we learn the verb to be.', 'วันนี้เรียน Verb to be แปลว่า "เป็น / อยู่ / คือ" มี 3 รูปให้เลือกใช้: am, is, are', 'wave'],
  ['I *am*', 'I am a student.', 'I (ฉัน) ใช้คู่กับ am เสมอ → I am a student. = ฉันเป็นนักเรียน'],
  ['He / She / It *is*', 'She is a teacher.', 'เขาคนเดียว (he, she) หรือสิ่งของ/สัตว์หนึ่งตัว (it) ใช้ is → She is a teacher. = เธอเป็นครู'],
  ['You / We / They *are*', 'They are friends.', 'you (คุณ), we (พวกเรา), they (พวกเขา) ใช้ are → They are friends. = พวกเขาเป็นเพื่อนกัน'],
  ["I'm · He's · She's|You're · We're · They're", "I'm happy. You're kind.", "พูดสั้นๆ แบบที่คนอังกฤษพูดจริง: I am → I'm, she is → she's, they are → they're"],
  ['The cat *is* black.|The cats *are* black.', 'The cat is black. The cats are black.', 'นามตัวเดียวใช้ is · ถ้ามีหลายตัว (cats มี s) ใช้ are'],
  ['I *am* hungry.|It *is* hot today.', 'I am hungry. It is hot today.', 'Verb to be ใช้บอกความรู้สึก อากาศ อาชีพ อายุ สถานที่ ได้หมดเลย ไม่ต้องมีกริยาตัวอื่น', 'nod'],
], [
  ['I ___ a nurse.', ['am', 'is', 'are'], 'I ใช้ am เสมอ'],
  ['She ___ my sister.', ['is', 'am', 'are'], 'she = คนเดียว ใช้ is'],
  ['We ___ at school.', ['are', 'is', 'am'], 'we ใช้ are'],
  ['The books ___ on the table.', ['are', 'is', 'am'], 'books มีหลายเล่ม ใช้ are'],
  ['It ___ very cold today.', ['is', 'are', 'am'], 'it ใช้ is'],
]);
L('A1', 'be2', '❓', 'to be: ปฏิเสธและคำถาม', 'to be: negatives and questions', [
  ["I am *not* tired.|She is*n't* here.", 'I am not tired.', 'ปฏิเสธ: เติม not หลัง am / is / are → I am not, she is not', 'wave'],
  ["is not = *isn't*|are not = *aren't*", "He isn't at home. They aren't late.", "พูดย่อ: is not → isn't, are not → aren't · ส่วน am not ไม่ย่อ ใช้ I'm not"],
  ['You are … → *Are* you …?', 'Are you a student?', 'ทำเป็นคำถาม: ย้าย am/is/are ขึ้นไปไว้หน้าประโยค'],
  ['He is … → *Is* he …?', 'Is he your brother?', 'He is → Is he…? · She is → Is she…? · It is → Is it…?'],
  ["Yes, I *am*.|No, I'*m not*.", "Are you hungry? Yes, I am.", "ตอบสั้นๆ ใช้ be ตัวเดิมที่ถาม: Are you…? → Yes, I am. / No, I'm not."],
  ["Yes, it *is*.|~Yes, it's.~", 'Is it hot? Yes, it is.', "ตอบ Yes แบบสั้น ห้ามย่อ: พูด Yes, it is. ไม่ใช่ Yes, it's."],
  ['*Where* is …?|*What* is …?', 'Where is the bank? What is your name?', 'คำถาม Wh-: คำถาม + is/are + ประธาน → Where is the bank? How are you?', 'nod'],
], [
  ['___ you happy?', ['Are', 'Is', 'Am'], 'you ใช้ are → Are you…?'],
  ['He ___ a doctor. He is a teacher.', ["isn't", "aren't", 'am not'], "he ใช้ is → isn't"],
  ['Is she your mom? — Yes, she ___.', ['is', "she's", 'are'], 'ตอบสั้นห้ามย่อ: Yes, she is.'],
  ["We ___ late. We're early.", ["aren't", "isn't", 'not'], "we ใช้ are → aren't"],
  ['Where ___ my keys?', ['are', 'is', 'am'], 'keys มีหลายดอก ใช้ are'],
]);
L('A1', 'pron', '👥', 'I, you, he, she, it, we, they', 'Subject pronouns', [
  ['I · you · he · she|it · we · they', 'I, you, he, she, it, we, they.', 'สรรพนามประธาน ใช้แทนชื่อคนหรือสิ่งของที่เป็นผู้ทำ', 'wave'],
  ['Tom → *he*|Mary → *she*', 'Tom is tall. He is tall.', 'ผู้ชายหนึ่งคน → he · ผู้หญิงหนึ่งคน → she'],
  ['a dog · a phone → *it*', 'This is my phone. It is new.', 'สัตว์ สิ่งของ เรื่องราว (หนึ่งอย่าง) → it'],
  ['Tom and I → *we*|Tom and Mary → *they*', 'Tom and I are friends. We are friends.', 'ถ้ามีเรารวมอยู่ด้วย → we · คนอื่นหลายคนหรือของหลายอย่าง → they'],
  ['*you* = คุณ / พวกคุณ', 'You are great, everyone!', 'you ใช้ได้ทั้งกับคนเดียวและหลายคน'],
  ['*I* ตัวใหญ่เสมอ|~i am~ → *I* am', 'My friend and I love English.', 'I เขียนเป็นตัวพิมพ์ใหญ่เสมอ ไม่ว่าจะอยู่ตรงไหนของประโยค', 'nod'],
], [
  ['My mother is a cook. ___ is great.', ['She', 'He', 'It'], 'แม่ = ผู้หญิง → she'],
  ['The car is red. ___ is new.', ['It', 'He', 'They'], 'รถ = สิ่งของ → it'],
  ['Ben and I play football. ___ play every day.', ['We', 'They', 'He'], 'มี I อยู่ด้วย → we'],
  ['The children are in the park. ___ are happy.', ['They', 'We', 'It'], 'เด็กหลายคน → they'],
  ['Mr. Lee is a pilot. ___ flies planes.', ['He', 'She', 'It'], 'Mr. = ผู้ชาย → he'],
]);
L('A1', 'do', '🔄', 'Do / Does / Don\'t / Doesn\'t', 'Do and does', [
  ['*Do* you like tea?|*Does* he like tea?', 'Do you like tea? Does he like tea?', 'ถามด้วยกริยาแท้ (like, eat, work): I / you / we / they ใช้ Do · he / she / it ใช้ Does', 'wave'],
  ['Does he like~s~? → Does he *like*?', 'Does she play the guitar?', 'หลัง Does กริยากลับเป็นรูปปกติ ไม่เติม s แล้ว เพราะ s ย้ายไปอยู่ที่ does แทน'],
  ["I *don't* eat meat.|She *doesn't* eat meat.", "I don't eat meat. She doesn't eat meat.", "ปฏิเสธ: don't (do not) / doesn't (does not) + กริยารูปปกติ"],
  ['Yes, I *do*. / No, I *don\'t*.|Yes, she *does*.', 'Do you like cats? Yes, I do.', 'ตอบสั้นๆ ใช้ do / does ตามที่ถาม'],
  ['*What* do you do?|*Where* does she live?', 'What do you do? Where does she live?', 'คำถาม Wh- + do/does + ประธาน + กริยา · What do you do? = คุณทำงานอะไร'],
  ['~Are you like~ → *Do* you like', 'Do you like coffee?', 'คนไทยพลาดบ่อย: ประโยคที่มีกริยาแท้ ห้ามใช้ am/is/are ถาม ต้องใช้ do/does'],
  ['*did* = อดีตของ do/does', 'Did you eat? Yes, I did.', 'เรื่องที่ผ่านไปแล้วใช้ did กับทุกประธาน → Did you…? / I didn\'t… (ดูต่อในบทอดีต)', 'nod'],
], [
  ['___ your sister work here?', ['Does', 'Do', 'Is'], 'sister = she → Does'],
  ["I ___ like spicy food.", ["don't", "doesn't", 'not'], "I → don't"],
  ['Does he ___ in Bangkok?', ['live', 'lives', 'living'], 'หลัง does ใช้รูปปกติ'],
  ['Do they speak Thai? — Yes, they ___.', ['do', 'does', 'are'], 'ตอบสั้นด้วย do'],
  ['Where ___ you work?', ['do', 'does', 'are'], 'you → do'],
]);
L('A1', 'ps', '⏰', 'I work / He works', 'Present simple', [
  ['I work · You work|He work*s* · She work*s*', 'I work. She works.', 'Present simple ใช้กับกิจวัตร ความจริง นิสัย · ถ้าประธานเป็น he / she / it ต้องเติม s ที่กริยา', 'wave'],
  ['every day · always|on Mondays', 'I drink coffee every day.', 'มักมีคำบอกความถี่ เช่น every day, always, usually, on Mondays'],
  ['watch→watch*es* · go→go*es*|study→stud*ies*', 'He watches TV. She goes to school.', 'เติม es หลัง ch, sh, s, x, o · พยัญชนะ + y เปลี่ยนเป็น ies'],
  ['have → *has*', 'He has breakfast at seven.', 'have เป็นคำพิเศษ: he / she / it ใช้ has'],
  ['The sun *rises* in the east.', 'The sun rises in the east.', 'ใช้บอกความจริงทั่วไปด้วย'],
  ['~He work~ → He work*s*', 'My father works in a factory.', 'ผิดบ่อยที่สุด! ลืมเติม s กับ he / she / it หรือชื่อคนคนเดียว', 'nod'],
], [
  ['She ___ English every day.', ['studies', 'study', 'studys'], 'she + study → studies'],
  ['They ___ football on Sundays.', ['play', 'plays', 'playing'], 'they ไม่เติม s'],
  ['My dad ___ to work by bus.', ['goes', 'go', 'gos'], 'go → goes'],
  ['Water ___ at 100 degrees.', ['boils', 'boil', 'boiling'], 'ความจริง + it → เติม s'],
  ['I ___ up at six.', ['get', 'gets', 'getting'], 'I ไม่เติม s'],
]);
L('A1', 'aan', '🍎', 'a / an', 'a and an', [
  ['*a* + เสียงพยัญชนะ|*an* + เสียงสระ', 'a cat, an apple.', 'a / an แปลว่า "หนึ่ง" ใช้กับของที่นับได้ชิ้นเดียว', 'wave'],
  ['*a* book · *a* dog · *a* car', 'a book, a dog, a car', 'คำถัดไปขึ้นต้นด้วยเสียงพยัญชนะ ใช้ a'],
  ['*an* egg · *an* orange|*an* umbrella', 'an egg, an orange, an umbrella', 'ขึ้นต้นด้วยเสียงสระ a e i o u ใช้ an'],
  ['*an* hour · *a* university', 'an hour, a university', 'ดูที่ "เสียง" ไม่ใช่ตัวอักษร: hour ออกเสียง "อาว" → an · university ออกเสียง "ยู" → a'],
  ["I'm *a* teacher.|She's *an* engineer.", "I'm a teacher. She's an engineer.", 'บอกอาชีพต้องมี a/an เสมอ ห้ามพูด I am teacher.'],
  ['~a books~ → two books', 'I have two books.', 'ของหลายชิ้นไม่ใช้ a / an', 'nod'],
], [
  ['I eat ___ apple every day.', ['an', 'a', '(ไม่ใส่)'], 'apple ขึ้นต้นด้วยเสียงสระ'],
  ['He is ___ student.', ['a', 'an', '(ไม่ใส่)'], 'student ขึ้นต้นด้วยเสียงพยัญชนะ'],
  ['Please wait ___ hour.', ['an', 'a', '(ไม่ใส่)'], 'hour ตัว h ไม่ออกเสียง'],
  ['She wants to be ___ doctor.', ['a', 'an', '(ไม่ใส่)'], 'บอกอาชีพต้องมี a'],
  ['I have three ___.', ['cats', 'a cats', 'an cat'], 'หลายตัวไม่ใช้ a/an'],
]);
L('A1', 'plural', '🐱', 'นามหลายชิ้น: cat → cats', 'Plural nouns', [
  ['1 cat → 2 cat*s*', 'one cat, two cats', 'นามพหูพจน์ (มีหลายชิ้น) ปกติเติม s', 'wave'],
  ['box→box*es* · bus→bus*es*|watch→watch*es*', 'boxes, buses, watches', 'คำที่ลงท้าย s, x, ch, sh เติม es'],
  ['bab*y* → bab*ies*|cit*y* → cit*ies*', 'one baby, two babies', 'พยัญชนะ + y เปลี่ยน y เป็น i แล้วเติม es (แต่ boy → boys เพราะหน้า y เป็นสระ)'],
  ['kni*fe* → kni*ves*|lea*f* → lea*ves*', 'a knife, two knives', 'บางคำลงท้าย f / fe เปลี่ยนเป็น ves'],
  ['man→*men* · child→*children*|foot→*feet* · person→*people*', 'one child, three children', 'คำพิเศษต้องจำ: man-men, woman-women, child-children, tooth-teeth, mouse-mice'],
  ['*fish* · *sheep*|*rice* · *water* · *money*', 'two fish, some rice', 'บางคำไม่เปลี่ยนรูป (fish, sheep) · นามนับไม่ได้ (rice, water) ไม่เติม s', 'nod'],
], [
  ['I have two ___.', ['brothers', 'brother', 'brotheres'], 'ปกติเติม s'],
  ['There are three ___ on the desk.', ['boxes', 'boxs', 'box'], 'x → es'],
  ['Five ___ are playing.', ['children', 'childs', 'childrens'], 'child → children'],
  ['Those ___ are cute.', ['babies', 'babys', 'baby'], 'y → ies'],
  ['My ___ hurt after the long walk.', ['feet', 'foots', 'feets'], 'foot → feet'],
]);
L('A1', 'this', '👉', 'this / that / these / those', 'this, that, these, those', [
  ['*this* = อันนี้ (ใกล้)|*that* = อันนั้น (ไกล)', 'This is my bag. That is your bag.', 'this ใกล้ตัว · that ไกลตัว · ใช้กับของชิ้นเดียว', 'wave'],
  ['*these* = พวกนี้|*those* = พวกนั้น', 'These are my shoes. Those are your shoes.', 'ของหลายชิ้น: ใกล้ใช้ these · ไกลใช้ those'],
  ['this / that + *is*|these / those + *are*', 'This is a pen. These are pens.', 'this/that ใช้ is · these/those ใช้ are'],
  ['*this* book · *those* birds', 'I like this book. Look at those birds!', 'วางไว้หน้าคำนามได้เลย'],
  ['*This is* Tom.', 'Mom, this is my friend Tom.', 'แนะนำคนให้รู้จักใช้ This is… · รับโทรศัพท์ก็ใช้ Hello, this is Ann.', 'nod'],
], [
  ['___ is my phone, here in my hand.', ['This', 'These', 'Those'], 'ใกล้ ชิ้นเดียว'],
  ['Look at ___ stars in the sky!', ['those', 'this', 'that'], 'ไกล หลายดวง'],
  ['___ shoes are new. I am wearing them.', ['These', 'That', 'This'], 'ใกล้ หลายชิ้น'],
  ['That ___ a big tree.', ['is', 'are', 'am'], 'that ใช้ is'],
  ['Mom, ___ is my teacher, Ms. Ann.', ['this', 'these', 'those'], 'แนะนำคนใช้ this is'],
]);
L('A1', 'have', '🎒', 'have / has', 'have and has', [
  ['I / you / we / they *have*|he / she / it *has*', 'I have a cat. She has a dog.', 'have = มี · ถ้าประธานเป็น he / she / it ใช้ has', 'wave'],
  ['She *has* long hair.', 'She has long hair.', 'ใช้บอกลักษณะ ของที่มี ครอบครัว เช่น I have two sisters.'],
  ["I *don't have* a car.|He *doesn't have* a car.", "He doesn't have a car.", "ปฏิเสธ: don't have / doesn't have (หลัง doesn't ใช้ have ไม่ใช่ has)"],
  ['*Do* you *have* a pen?|*Does* she *have* a bike?', 'Do you have a pen? Does she have a bike?', 'ถาม: Do / Does + ประธาน + have'],
  ['*have* breakfast · *have* fun', 'I have breakfast at seven.', 'have ยังแปลว่า กิน / ทำ ได้: have lunch, have a shower, have a party', 'nod'],
], [
  ['My brother ___ two cats.', ['has', 'have', 'haves'], 'brother = he → has'],
  ['We ___ a big house.', ['have', 'has', 'is'], 'we → have'],
  ["She doesn't ___ a phone.", ['have', 'has', 'having'], "หลัง doesn't ใช้ have"],
  ['___ they have a car?', ['Do', 'Does', 'Are'], 'they → Do'],
  ['I ___ lunch at noon.', ['have', 'has', 'am'], 'have lunch = กินข้าวเที่ยง'],
]);
L('A1', 'can', '💪', 'can / can\'t', 'can and can\'t', [
  ['I *can* swim.|She *can* swim.', 'I can swim. She can swim.', 'can = สามารถ / ทำได้ · ทุกประธานใช้ can เหมือนกันหมด ไม่เติม s', 'wave'],
  ['can + *กริยารูปปกติ*', 'He can speak English.', 'หลัง can ใช้กริยารูปปกติเสมอ ไม่มี to ไม่เติม s'],
  ["I *can't* drive.", "I can't drive.", "ปฏิเสธ: cannot / can't"],
  ['*Can* you help me?', 'Can you help me, please?', 'ถาม: Can + ประธาน + กริยา · ใช้ขอร้องได้ด้วย'],
  ['*Can* I sit here?', 'Can I sit here?', 'Can I…? = ขออนุญาต'],
  ['~can to swim~ · ~she cans~', 'She can play the piano.', 'ผิดบ่อย: can to swim ✗ · she cans ✗', 'nod'],
], [
  ['She can ___ very fast.', ['run', 'runs', 'to run'], 'หลัง can ใช้รูปปกติ'],
  ['___ you open the window, please?', ['Can', 'Do', 'Are'], 'ขอร้อง'],
  ['Penguins ___ fly.', ["can't", "doesn't", 'not can'], "ปฏิเสธ → can't"],
  ['My brother ___ play chess.', ['can', 'cans', 'can to'], 'ไม่เติม s'],
  ['___ I use your pen?', ['Can', 'Am', 'Does'], 'ขออนุญาต'],
]);
L('A1', 'there', '🏠', 'There is / There are', 'There is, there are', [
  ['There *is* a cat.|There *are* two cats.', 'There is a cat. There are two cats.', 'There is / There are = "มี (อยู่ที่ไหนสักแห่ง)" ไม่ได้แปลว่า "ฉันมี"', 'wave'],
  ['There is + *1 ชิ้น / นับไม่ได้*', 'There is some water in the bottle.', 'ของชิ้นเดียว หรือนามนับไม่ได้ (water, money) ใช้ There is'],
  ["There *isn't* …|There *aren't any* …", "There aren't any chairs.", "ปฏิเสธ: There isn't a… / There aren't any…"],
  ['*Is there* a bank near here?', 'Is there a bank near here?', 'ถาม: Is there…? / Are there…?'],
  ['~It has a park~ → *There is* a park', 'There is a big park in my town.', 'คนไทยชอบพูด "It has…" เวลาบอกว่าที่นี่มีอะไร ต้องใช้ There is', 'nod'],
], [
  ['There ___ a book on the desk.', ['is', 'are', 'have'], '1 เล่ม'],
  ['There ___ many people here.', ['are', 'is', 'has'], 'หลายคน'],
  ['___ there a toilet here?', ['Is', 'Are', 'Do'], 'ห้องน้ำ 1 ห้อง'],
  ["There ___ any milk in the fridge.", ["isn't", "aren't", "don't"], 'milk นับไม่ได้'],
  ['In my school, ___ a big library.', ['there is', 'it has', 'have'], 'บอกว่ามี ใช้ there is'],
]);
L('A1', 'poss', '🔑', 'my, your, his, her + \'s', 'Possessives', [
  ['I→*my* · you→*your*|he→*his* · she→*her*', 'This is my book.', 'คำบอกความเป็นเจ้าของ วางไว้หน้าคำนาม', 'wave'],
  ['it→*its* · we→*our*|they→*their*', 'The dog wags its tail.', "its (ไม่มี ') = ของมัน · ส่วน it's = it is"],
  ["Tom*'s* car|my mother*'s* bag", "This is Tom's car.", "ชื่อคน + 's = ของ… → Tom's car = รถของทอม"],
  ["the students*'* room", "This is the teachers' room.", "นามหลายคนที่ลงท้าย s อยู่แล้ว เติมแค่ ' → students'"],
  ["Whose bag is this?|It's *mine*.", "Whose bag is this? It's mine.", 'ถ้าไม่มีคำนามตามหลัง ใช้ mine, yours, his, hers, ours, theirs', 'nod'],
], [
  ['She loves ___ cat.', ['her', 'she', 'hers'], 'ของเธอ + นาม → her'],
  ['We clean ___ room every day.', ['our', 'we', 'ours'], 'ของพวกเรา + นาม → our'],
  ["This is ___ phone.", ["Jim's", 'Jims', 'Jim'], "ชื่อ + 's"],
  ['The bird hurt ___ wing.', ['its', "it's", 'it'], 'its = ของมัน'],
  ["Is this pen yours? — Yes, it's ___.", ['mine', 'my', 'me'], 'ไม่มีนามตาม ใช้ mine'],
]);
L('A1', 'place', '📦', 'in / on / under / at', 'Prepositions of place', [
  ['*in* the box|*on* the box|*under* the box', 'The cat is in the box.', 'in = ข้างใน · on = บน (ติดผิว) · under = ข้างใต้', 'wave'],
  ['*next to* · *behind*|*in front of*', 'The bank is next to the school.', 'next to = ข้างๆ · behind = ข้างหลัง · in front of = ข้างหน้า'],
  ['*between* A and B', 'The cafe is between the bank and the post office.', 'between = ระหว่าง (สองสิ่ง)'],
  ['*in* Bangkok · *in* the room|*at* home · *at* work', 'I am at home.', 'in = อยู่ข้างในพื้นที่หรือเมือง · at = ที่จุดหนึ่ง (at home, at work, at the bus stop)'],
  ['*on* the wall · *on* the bus', 'There is a clock on the wall.', 'on the wall, on the floor, on the bus, on the train', 'nod'],
], [
  ['The keys are ___ the table.', ['on', 'in', 'at'], 'บนโต๊ะ'],
  ['My sister lives ___ Chiang Mai.', ['in', 'on', 'at'], 'เมือง → in'],
  ["I'm ___ work now.", ['at', 'in', 'on'], 'at work'],
  ['The dog is sleeping ___ the bed.', ['under', 'between', 'at'], 'ใต้เตียง'],
  ['B is ___ A and C.', ['between', 'next', 'behind'], 'ระหว่างสองสิ่ง'],
]);
L('A1', 'time', '📅', 'at / on / in กับเวลา', 'Prepositions of time', [
  ["*at* 7 o'clock|*on* Monday|*in* July", "at seven o'clock, on Monday, in July", 'at = เวลาเป๊ะๆ · on = วัน / วันที่ · in = เดือน ปี ฤดู ช่วงเวลายาว', 'wave'],
  ['*at* night · *at* noon', 'I sleep at night.', 'at night, at noon, at midnight'],
  ['*on* my birthday · *on* 5 May', 'See you on Friday!', 'วันในสัปดาห์ วันที่ วันพิเศษ → on'],
  ['*in* the morning|*in* 2026 · *in* summer', 'I study in the morning.', 'in the morning / afternoon / evening · ปี · ฤดู'],
  ['~on next week~ → next week', 'See you next week.', 'คำที่มี next, last, this, every นำหน้า ไม่ต้องใส่ at / on / in', 'nod'],
], [
  ['The class starts ___ 9:00.', ['at', 'on', 'in'], 'เวลาเป๊ะ'],
  ['I was born ___ 2001.', ['in', 'on', 'at'], 'ปี'],
  ['We have a test ___ Friday.', ['on', 'in', 'at'], 'วัน'],
  ['I drink coffee ___ the morning.', ['in', 'at', 'on'], 'in the morning'],
  ['See you ___ Monday!', ['on', 'at', 'in'], 'วัน'],
]);
L('A1', 'imp', '📢', 'ประโยคคำสั่ง และ Let\'s', "Imperatives and Let's", [
  ['*Open* the door.|*Sit* down, please.', 'Open the door. Sit down, please.', 'ประโยคคำสั่ง: ขึ้นต้นด้วยกริยาเลย ไม่ต้องมีประธาน', 'wave'],
  ["*Don't* run!|*Don't* be late.", "Don't run! Don't be late.", "ห้าม: Don't + กริยา"],
  ["*Let's* go!|*Let's* eat.", "Let's go! Let's eat.", "Let's + กริยา = ชวนให้ทำด้วยกัน"],
  ['*Please* close the window.', 'Please close the window.', 'ใส่ please ให้สุภาพขึ้น', 'nod'],
], [
  ['___ your book to page 10.', ['Open', 'Opens', 'Opening'], 'ขึ้นต้นด้วยกริยารูปปกติ'],
  ["___ touch that! It's hot.", ["Don't", 'Not', 'No'], "ห้าม → Don't"],
  ["___ go to the beach!", ["Let's", 'Let', 'Lets us'], "ชวน → Let's"],
  ["Don't ___ noisy in the library.", ['be', 'are', 'is'], "Don't be…"],
  ['Please ___ down.', ['sit', 'sits', 'sitting'], 'รูปปกติ'],
]);

/* ======================= A2 ======================= */
L('A2', 'cont', '🏃', 'กำลังทำ: am / is / are + ing', 'Present continuous', [
  ['am / is / are + *V-ing*', 'I am eating now.', 'กำลังทำอยู่ตอนนี้: am / is / are + กริยาเติม ing', 'wave'],
  ['now · at the moment|Look! · Listen!', "Look! It's raining.", 'คำที่มักเจอ: now, right now, at the moment, Look!, Listen!'],
  ['make→mak*ing* · run→run*ning*|lie→l*ying*', 'She is running. He is making tea.', 'ลงท้าย e ตัด e · สระสั้น+พยัญชนะ เบิ้ลตัวท้าย (run→running, sit→sitting) · ie → ying'],
  ["She *isn't* sleeping.|*Are* you listening?", 'Are you listening?', 'ปฏิเสธเติม not · คำถามย้าย am/is/are ขึ้นหน้า'],
  ['I *walk* every day.|Today I *am taking* a taxi.', 'I usually walk, but today I am taking a taxi.', 'เทียบกัน: กิจวัตร → present simple · กำลังทำตอนนี้ → continuous'],
  ['~I am knowing~ → I *know*', 'I know the answer. I like it.', 'กริยาบอกความคิด/ความรู้สึก (know, like, want, need, understand) ไม่นิยมเติม ing', 'nod'],
], [
  ['Be quiet! The baby ___.', ['is sleeping', 'sleeps', 'sleeping'], 'กำลังหลับ'],
  ['They ___ football now.', ['are playing', 'play', 'is playing'], 'they are + ing'],
  ['I ___ the answer.', ['know', 'am knowing', 'knowing'], 'know ไม่ใช้ ing'],
  ['She usually ___ to work by car.', ['goes', 'is going', 'go'], 'usually = กิจวัตร'],
  ['___ you watching TV?', ['Are', 'Do', 'Is'], 'continuous ถามด้วย are'],
]);
L('A2', 'was', '⏪', 'was / were', 'was and were', [
  ['am / is → *was*|are → *were*', 'I was at home yesterday.', 'Verb to be ในอดีต: am / is → was · are → were', 'wave'],
  ['I / he / she / it *was*|you / we / they *were*', 'They were happy.', 'I, he, she, it ใช้ was · you, we, they ใช้ were'],
  ["*wasn't* · *weren't*", "It wasn't cold. We weren't late.", 'ปฏิเสธ: was not → wasn\'t · were not → weren\'t'],
  ['*Were* you at school?|*Was* it fun?', 'Were you at school yesterday? Yes, I was.', 'ถาม: ย้าย was / were ขึ้นหน้า'],
  ['yesterday · last night|two days *ago*', 'I was born in 2001.', 'คำบอกอดีต: yesterday, last…, …ago · I was born = ฉันเกิด', 'nod'],
], [
  ['I ___ tired last night.', ['was', 'were', 'am'], 'I → was'],
  ['They ___ at the party yesterday.', ['were', 'was', 'are'], 'they → were'],
  ['___ she at work on Monday?', ['Was', 'Were', 'Did'], 'she → was'],
  ['The test ___ easy. It was hard.', ["wasn't", "weren't", "didn't"], 'test = it → wasn\'t'],
  ['Where ___ you born?', ['were', 'was', 'did'], 'you → were'],
]);
L('A2', 'ed', '✅', 'อดีต: เติม -ed', 'Past simple: regular verbs', [
  ['work → work*ed*|play → play*ed*', 'I worked yesterday.', 'อดีต: เติม ed ที่กริยาปกติ ใช้เหมือนกันทุกประธาน', 'wave'],
  ['live→liv*ed* · stop→stop*ped*|study→stud*ied*', 'She studied English last night.', 'ลงท้าย e เติม d · สระสั้น+พยัญชนะ เบิ้ล · พยัญชนะ + y → ied'],
  ['-ed: walk*ed* · play*ed* · want*ed*', 'walked, played, wanted', 'เสียง ed มี 3 แบบ: walked (ท) · played (ด) · wanted / needed (อิด)'],
  ["I *didn't* work.|~didn't worked~", "I didn't work on Sunday.", "ปฏิเสธ: didn't + กริยารูปปกติ (ไม่เติม ed)"],
  ['*Did* you call me?', 'Did you call me? Yes, I did.', 'ถาม: Did + ประธาน + กริยารูปปกติ', 'nod'],
], [
  ['We ___ TV last night.', ['watched', 'watch', 'watching'], 'อดีต เติม ed'],
  ['She ___ for the test yesterday.', ['studied', 'studyed', 'studies'], 'y → ied'],
  ["I didn't ___ him.", ['call', 'called', 'calls'], "หลัง didn't ใช้รูปปกติ"],
  ['___ you visit Chiang Mai last year?', ['Did', 'Do', 'Were'], 'อดีต ถามด้วย Did'],
  ['The bus ___ suddenly.', ['stopped', 'stoped', 'stops'], 'เบิ้ล p'],
]);
L('A2', 'irr', '🚶', 'อดีตอปกติ: go → went', 'Past simple: irregular verbs', [
  ['go → *went*|eat → *ate*', 'I went to school. I ate rice.', 'กริยาอปกติ เปลี่ยนรูปเอง ไม่เติม ed ต้องจำ', 'wave'],
  ['see→*saw* · buy→*bought*|take→*took* · make→*made*', 'I saw a movie and bought popcorn.', 'ใช้บ่อยมาก: see-saw, buy-bought, take-took, make-made, get-got, come-came'],
  ['have→*had* · do→*did*|say→*said* · write→*wrote*', 'I had a good day.', 'อีกชุด: have-had, do-did, say-said, write-wrote, sleep-slept, drink-drank'],
  ["I *didn't go*.|~didn't went~", "I didn't go to work.", "ปฏิเสธ/คำถามมี did แล้ว กริยากลับเป็นรูปปกติ → didn't go"],
  ['*Did* you *see* it?|What *did* you *eat*?', 'What did you eat for lunch?', 'Wh- + did + ประธาน + กริยารูปปกติ', 'nod'],
], [
  ['Yesterday I ___ to the market.', ['went', 'goed', 'go'], 'go → went'],
  ['She ___ a new bag last week.', ['bought', 'buyed', 'buy'], 'buy → bought'],
  ["He didn't ___ breakfast.", ['eat', 'ate', 'eaten'], "หลัง didn't ใช้รูปปกติ"],
  ['What did you ___ last weekend?', ['do', 'did', 'done'], 'หลัง did ใช้รูปปกติ'],
  ['We ___ a great movie.', ['saw', 'seed', 'see'], 'see → saw'],
]);
L('A2', 'will', '🔮', 'will / be going to', 'Future: will and going to', [
  ['*will* + กริยา', 'I will call you tomorrow.', 'will = จะ (ตัดสินใจตอนพูด สัญญา คาดเดา)', 'wave'],
  ["It's cold. I'*ll* close the window.", "I'll close the window.", "ตัดสินใจทันทีตอนนั้น → will ('ll)"],
  ['be *going to* + กริยา', 'I am going to visit my grandma this weekend.', 'be going to = ตั้งใจ / วางแผนไว้แล้ว'],
  ["Look at the clouds!|It's *going to* rain.", "Look at those clouds. It's going to rain.", 'เห็นหลักฐานตรงหน้า → going to'],
  ["*won't* = will not", "I won't be late. I promise.", "ปฏิเสธ will → won't", 'nod'],
], [
  ['The phone is ringing. I ___ answer it.', ["'ll", 'am going to', 'going'], 'ตัดสินใจทันที'],
  ['We ___ fly to Japan next month. We booked the tickets.', ['are going to', 'will to', 'going'], 'แผนที่วางไว้แล้ว'],
  ["I promise I ___ tell anyone.", ["won't", "don't", 'am not'], "สัญญา → won't"],
  ['Be careful! You ___ fall!', ['are going to', 'will to', 'going'], 'เห็นหลักฐาน'],
  ['Maybe it ___ be sunny tomorrow.', ['will', 'is', 'going'], 'คาดเดา'],
]);
L('A2', 'comp', '📏', 'เปรียบเทียบ: -er / the -est', 'Comparatives and superlatives', [
  ['tall → tall*er* → the tall*est*', 'Tom is taller than Ben. He is the tallest.', 'คำสั้น: เติม er (กว่า) · the + est (ที่สุด)', 'wave'],
  ['big→big*ger* · happy→happ*ier*', 'An elephant is bigger than a horse.', 'เบิ้ลตัวท้าย (big-bigger) · y → ier (happy-happier)'],
  ['*more* beautiful|*the most* expensive', 'This phone is more expensive than that one.', 'คำยาว 2–3 พยางค์ขึ้นไป: more… / the most…'],
  ['good → *better* → *the best*|bad → *worse* → *the worst*', 'My English is better now.', 'คำพิเศษ: good-better-best · bad-worse-worst'],
  ['A is *as* tall *as* B.', 'She is as tall as her mother.', 'as … as = เท่ากับ', 'nod'],
], [
  ['A car is ___ than a bike.', ['faster', 'fast', 'more fast'], 'คำสั้น + er'],
  ['This is ___ book in the library.', ['the most interesting', 'the interestingest', 'more interesting'], 'คำยาว → the most'],
  ['Today is ___ than yesterday.', ['hotter', 'hoter', 'more hot'], 'เบิ้ล t'],
  ['He is the ___ player on the team.', ['best', 'goodest', 'better'], 'good → the best'],
  ['My room is as big ___ yours.', ['as', 'than', 'like'], 'as … as'],
]);
L('A2', 'freq', '🔁', 'always / usually / never', 'Adverbs of frequency', [
  ['*always* 100% · *usually* 80%|*often* · *sometimes* · *never* 0%', 'I always brush my teeth.', 'คำบอกความถี่ เรียงจากบ่อยที่สุดไปไม่เคยเลย', 'wave'],
  ['I *always* get up early.', 'I usually walk to work.', 'วางไว้หน้ากริยาแท้'],
  ['She is *always* late.', 'He is never tired.', 'แต่ถ้าเป็น verb to be ให้วางไว้ข้างหลัง'],
  ['How often…?|*once* a week · *twice* a day', 'How often do you exercise? Twice a week.', 'ถามความถี่ใช้ How often · ตอบ once / twice / three times a…', 'nod'],
], [
  ['I ___ drink coffee. I hate it.', ['never', 'always', 'usually'], 'เกลียด = ไม่เคยดื่ม'],
  ['She ___ late for class.', ['is often', 'often is', 'often'], 'หลัง verb to be'],
  ['We ___ go to the beach in summer.', ['usually', 'are usually', 'usual'], 'หน้ากริยาแท้'],
  ['How ___ do you play tennis?', ['often', 'many', 'long'], 'ถามความถี่'],
  ['I go to the gym ___ a week.', ['twice', 'two', 'second'], 'สองครั้ง = twice'],
]);
L('A2', 'some', '🥛', 'some / any / much / many', 'Countable and uncountable', [
  ['*นับได้*: apple, chair|*นับไม่ได้*: water, rice, money', 'two apples, some water', 'นามนับไม่ได้ ไม่มี a/an และไม่เติม s', 'wave'],
  ['*some* — บอกเล่า|*any* — ปฏิเสธ/คำถาม', 'I have some money. Do you have any money?', 'some ใช้บอกเล่า · any ใช้ปฏิเสธและคำถาม'],
  ['*many* + นับได้|*much* + นับไม่ได้', 'How many eggs? How much milk?', 'many books · much time'],
  ['*a lot of* — ได้ทั้งคู่', 'She has a lot of friends and a lot of time.', 'a lot of ใช้ได้กับทั้งสองแบบ'],
  ['*Would you like some* tea?', 'Would you like some tea?', 'เวลาเสนอหรือขอของ ใช้ some แม้เป็นคำถาม', 'nod'],
], [
  ['How ___ water do you drink?', ['much', 'many', 'a'], 'water นับไม่ได้'],
  ["There aren't ___ eggs left.", ['any', 'some', 'much'], 'ปฏิเสธ → any'],
  ['I need ___ help, please.', ['some', 'any', 'many'], 'บอกเล่า → some'],
  ['How ___ students are in your class?', ['many', 'much', 'lot'], 'students นับได้'],
  ['Would you like ___ coffee?', ['some', 'any', 'many'], 'เสนอ → some'],
]);
L('A2', 'obj', '🤝', 'me / him / her / us / them', 'Object pronouns', [
  ['I→*me* · he→*him* · she→*her*|we→*us* · they→*them*', 'She loves me.', 'ผู้ถูกกระทำ (กรรม) ใช้รูปนี้ วางหลังกริยาหรือคำบุพบท', 'wave'],
  ['Call *me*. · Help *us*.', 'Can you help us?', 'วางหลังกริยา'],
  ['with *him* · for *her* · to *them*', 'This gift is for her.', 'วางหลังคำบุพบท (with, for, to, at)'],
  ['~Me like~ → *I* like *him*', 'I like him and he likes me.', 'ประธานใช้ I / he / she · กรรมใช้ me / him / her', 'nod'],
], [
  ['Please give ___ the pen. (ฉัน)', ['me', 'I', 'my'], 'กรรม → me'],
  ['I saw Tom and talked to ___.', ['him', 'he', 'his'], 'หลัง to → him'],
  ['These cookies are for ___. (พวกเรา)', ['us', 'we', 'our'], 'หลัง for → us'],
  ["Where are my keys? I can't find ___.", ['them', 'they', 'it'], 'keys หลายดอก → them'],
  ['Mary called ___ yesterday. (เขาผู้ชาย)', ['him', 'he', 'his'], 'กรรม → him'],
]);
L('A2', 'wh', '🕵️', 'What / Where / When / Who / Why / How', 'Wh- questions', [
  ['*What* อะไร · *Where* ที่ไหน|*When* เมื่อไหร่ · *Who* ใคร', 'What is this? Where do you live?', 'คำถามพื้นฐานที่ต้องรู้', 'wave'],
  ['*Why* ทำไม → *Because*…|*How* อย่างไร', 'Why are you late? Because the bus was late.', 'ถาม Why ตอบด้วย Because'],
  ['*How many* · *How much*|*How old* · *How long*', 'How old are you? How long is the film?', 'How + คำ = กี่… / เท่าไหร่ / นานแค่ไหน'],
  ['*Which* อันไหน · *Whose* ของใคร', 'Which color do you like? Whose bag is this?', 'Which เลือกจากตัวเลือก · Whose ถามเจ้าของ'],
  ['Wh + *do / does / did / be* + ประธาน', 'Where did you go?', 'ลำดับ: คำถาม + do/does/did หรือ be + ประธาน + กริยา', 'nod'],
], [
  ['___ do you go to work? — By bus.', ['How', 'What', 'Who'], 'วิธีเดินทาง → How'],
  ['___ is your birthday? — In May.', ['When', 'Where', 'Who'], 'เวลา → When'],
  ['___ is that man? — My uncle.', ['Who', 'What', 'Which'], 'คน → Who'],
  ['___ much is this shirt?', ['How', 'What', 'Which'], 'ราคา → How much'],
  ["___ are you crying? — Because I'm sad.", ['Why', 'How', 'When'], 'เหตุผล → Why'],
]);

/* ======================= B1 ======================= */
L('B1', 'pp', '🌏', 'Present perfect: have + V3', 'Present perfect', [
  ['have / has + *V3*', 'I have visited Japan.', 'Present perfect = เคย / ทำแล้ว เชื่อมอดีตกับตอนนี้ ไม่บอกเวลาที่แน่นอน', 'wave'],
  ['go-went-*gone* · eat-ate-*eaten*|see-saw-*seen* · do-did-*done*', 'Have you seen this movie?', 'V3 (past participle) ของกริยาอปกติต้องจำ'],
  ['*ever* · *never*', 'Have you ever eaten durian? I have never been to Paris.', 'ever = เคยไหม (ใช้ในคำถาม) · never = ไม่เคย'],
  ['*just* · *already* · *yet*', "I've just finished. Have you done it yet?", 'just = เพิ่ง · already = แล้ว · yet = หรือยัง / ยัง (คำถาม/ปฏิเสธ วางท้ายประโยค)'],
  ['*been* to ≠ *gone* to', 'She has gone to Japan. She is there now.', 'been to = เคยไปแล้วกลับมา · gone to = ไปแล้วยังไม่กลับ', 'nod'],
], [
  ['I have never ___ sushi.', ['eaten', 'ate', 'eat'], 'have + V3'],
  ['___ you ever been to Korea?', ['Have', 'Did', 'Are'], 'present perfect ถามด้วย Have'],
  ['She ___ just arrived home.', ['has', 'have', 'is'], 'she → has'],
  ["I haven't finished my homework ___.", ['yet', 'already', 'just'], 'ปฏิเสธ → yet'],
  ["Tom isn't here. He has ___ to the bank.", ['gone', 'been', 'went'], 'ยังไม่กลับ → gone'],
]);
L('B1', 'for', '⌛', 'for / since และ perfect กับ past', 'for, since, perfect vs past', [
  ['*for* + ช่วงเวลา|*since* + จุดเริ่ม', 'I have lived here for five years, since 2021.', 'for two years · since 2021 / since Monday', 'wave'],
  ['*How long* have you…?', 'How long have you worked here?', 'ถามว่าทำมานานแค่ไหนแล้ว'],
  ['*Past simple* + เวลาที่แน่นอน', 'I visited Japan in 2019.', 'มี yesterday, last…, ago, in 2019 → ใช้ past simple'],
  ['~I have seen him yesterday~', 'I saw him yesterday.', 'ห้ามใช้ present perfect กับเวลาในอดีตที่ระบุชัด'],
  ['I *have worked* here since 2020.|I *worked* there in 2018.', 'I have worked here since 2020.', 'ยังทำอยู่ → perfect · จบไปแล้ว → past', 'nod'],
], [
  ["I've known her ___ ten years.", ['for', 'since', 'from'], 'ช่วงเวลา → for'],
  ['He has worked here ___ January.', ['since', 'for', 'ago'], 'จุดเริ่ม → since'],
  ['We ___ to Phuket last summer.', ['went', 'have gone', 'have been'], 'last summer → past'],
  ['___ have you lived in Bangkok?', ['How long', 'How much', 'When'], 'นานแค่ไหน'],
  ['I ___ this movie three times.', ['have seen', 'seen', 'am seeing'], 'นับครั้ง ไม่ระบุเวลา'],
]);
L('B1', 'pcont', '📞', 'was / were + ing', 'Past continuous', [
  ['was / were + *V-ing*', 'I was sleeping at ten last night.', 'กำลังทำอยู่ ณ เวลาหนึ่งในอดีต', 'wave'],
  ['I *was cooking* *when*|the phone *rang*.', 'I was cooking when the phone rang.', 'เหตุการณ์ยาว (continuous) ถูกขัดด้วยเหตุการณ์สั้น (past simple)'],
  ['*While* I was walking, …', 'While I was walking home, it started to rain.', 'while + continuous = ระหว่างที่…'],
  ['What *were* you *doing*?', 'What were you doing at eight?', 'ถาม: was/were + ประธาน + V-ing', 'nod'],
], [
  ['At 9 pm I ___ TV.', ['was watching', 'watched', 'am watching'], 'กำลังทำ ณ เวลานั้น'],
  ['They ___ dinner when I arrived.', ['were having', 'had', 'was having'], 'they → were'],
  ['I was taking a shower when the lights ___ out.', ['went', 'were going', 'go'], 'เหตุการณ์สั้น → past'],
  ['___ I was driving, I saw an accident.', ['While', 'During', 'Since'], 'while + continuous'],
  ['What ___ you doing yesterday at noon?', ['were', 'was', 'did'], 'you → were'],
]);
L('B1', 'if1', '☔', 'If it rains, I will…', 'First conditional', [
  ['*If* + present, … *will* + V', 'If it rains, I will stay home.', 'เงื่อนไขที่เกิดขึ้นได้จริงในอนาคต', 'wave'],
  ['~If it will rain~', 'If you study, you will pass.', 'หลัง if ใช้ present ห้ามใช้ will'],
  ['I will go *if* you go.', "I'll come if you invite me.", 'สลับได้ · ถ้า if อยู่หน้าประโยคให้ใส่ comma'],
  ['*unless* = if … not', "You'll be late unless you hurry.", 'unless = ถ้าไม่…'],
  ['*Zero*: If you heat ice,|it *melts*.', 'If you heat ice, it melts.', 'ความจริงที่เป็นเสมอ ใช้ present ทั้งสองฝั่ง', 'nod'],
], [
  ['If you ___ hard, you will pass.', ['study', 'will study', 'studied'], 'หลัง if ใช้ present'],
  ["If it's sunny, we ___ to the beach.", ['will go', 'go to', 'went'], 'ผล → will'],
  ["You won't get better ___ you see a doctor.", ['unless', 'if', 'when'], 'ถ้าไม่ → unless'],
  ['If you mix red and white, you ___ pink.', ['get', 'will got', 'got'], 'ความจริง → present'],
  ["I'll call you if I ___ time.", ['have', 'will have', 'had'], 'หลัง if ใช้ present'],
]);
L('B1', 'must', '⚠️', 'should / must / have to', 'should, must, have to', [
  ['*should* = ควร', 'You should drink more water.', 'ให้คำแนะนำ', 'wave'],
  ['*must* = ต้อง (กฎ / ผู้พูดสั่ง)', 'You must wear a helmet.', 'กฎหรือความรู้สึกของผู้พูด'],
  ['*have to* = ต้อง (เพราะสถานการณ์)', 'I have to work on Saturday.', 'จำเป็นเพราะสถานการณ์ · อดีตใช้ had to'],
  ["*mustn't* = ห้าม|*don't have to* = ไม่จำเป็น", "You mustn't smoke here. You don't have to come.", "mustn't กับ don't have to ความหมายต่างกันมาก!"],
  ['should / must + *V*', 'She should see a doctor.', 'หลัง modal ใช้กริยารูปปกติ', 'nod'],
], [
  ['You look tired. You ___ go to bed.', ['should', 'must to', 'have'], 'แนะนำ → should'],
  ["You ___ park here. It's illegal.", ["mustn't", "don't have to", "shouldn't to"], 'ผิดกฎหมาย → ห้าม'],
  ["Tomorrow is a holiday. I ___ get up early.", ["don't have to", "mustn't", "haven't"], 'ไม่จำเป็น'],
  ['Yesterday I ___ wait for an hour.', ['had to', 'must', 'have to'], 'อดีต → had to'],
  ['She ___ wear a uniform at work.', ['has to', 'have to', 'must to'], 'she → has to'],
]);
L('B1', 'ger', '🎧', 'V-ing หรือ to V', 'Gerunds and infinitives', [
  ['enjoy · finish · mind|+ *V-ing*', 'I enjoy reading.', 'กริยาพวกนี้ตามด้วย V-ing', 'wave'],
  ['want · need · decide · hope|+ *to V*', 'I want to learn English.', 'กริยาพวกนี้ตามด้วย to V'],
  ['like · love · start|+ *V-ing* หรือ *to V*', 'I like swimming. I like to swim.', 'ใช้ได้ทั้งสองแบบ ความหมายใกล้เคียง'],
  ['หลัง preposition → *V-ing*', "I'm good at cooking. Thanks for helping.", 'at, for, about, of, in + V-ing'],
  ['*stop* smoking ≠ *stop to* smoke', 'He stopped smoking.', 'stop + ing = เลิกทำ · stop + to = หยุด(สิ่งที่ทำอยู่)เพื่อไปทำ…', 'nod'],
], [
  ['I enjoy ___ to music.', ['listening', 'to listen', 'listen'], 'enjoy + ing'],
  ['She decided ___ a new car.', ['to buy', 'buying', 'buy'], 'decide + to'],
  ["I'm interested in ___ Japanese.", ['learning', 'to learn', 'learn'], 'หลัง in → ing'],
  ['He finished ___ the report.', ['writing', 'to write', 'write'], 'finish + ing'],
  ['We hope ___ you soon.', ['to see', 'seeing', 'see'], 'hope + to'],
]);
L('B1', 'pass', '🏗️', 'Passive: ถูกกระทำ', 'The passive', [
  ['People *speak* English.|English *is spoken*.', 'English is spoken all over the world.', 'Passive = ถูกกระทำ: be + V3 · เน้นสิ่งที่ถูกทำ ไม่ใช่คนทำ', 'wave'],
  ['is / are + V3 (ปัจจุบัน)|was / were + V3 (อดีต)', 'This bridge was built in 1990.', 'เปลี่ยนเวลาที่ตัว be'],
  ['*by* + ผู้กระทำ', 'The book was written by a Thai author.', 'อยากบอกว่าใครทำ ใช้ by'],
  ['*made in* · *made of*|*is called*', 'This phone is made in Thailand.', 'วลีที่ใช้บ่อย: made in, made of, is called', 'nod'],
], [
  ['Rice ___ in many countries.', ['is grown', 'grows by', 'is grow'], 'be + V3'],
  ['The window ___ yesterday.', ['was broken', 'is broken', 'broke by'], 'yesterday → was'],
  ['This song was sung ___ a famous singer.', ['by', 'from', 'with'], 'ผู้กระทำ → by'],
  ['These cars ___ in Japan.', ['are made', 'is made', 'made'], 'cars → are'],
  ['The letters ___ every morning.', ['are delivered', 'delivered', 'is delivered'], 'letters → are'],
]);
L('B1', 'rel', '🔗', 'who / which / that / where', 'Relative clauses', [
  ['*who* — คน', 'A teacher is a person who teaches.', 'who ใช้ขยายคน', 'wave'],
  ['*which* — สิ่งของ / สัตว์', 'This is the phone which I bought.', 'which ใช้ขยายสิ่งของ'],
  ['*that* — ได้ทั้งคนและของ', 'The man that lives next door is kind.', 'that ใช้แทน who หรือ which ได้'],
  ['*where* — สถานที่', 'This is the house where I was born.', 'where ขยายสถานที่'],
  ['*whose* — ของ…', 'I have a friend whose father is a pilot.', 'whose = ซึ่ง…ของเขา', 'nod'],
], [
  ['The girl ___ is singing is my sister.', ['who', 'which', 'where'], 'คน → who'],
  ['I lost the book ___ you gave me.', ['which', 'who', 'where'], 'ของ → which'],
  ['That is the cafe ___ we met.', ['where', 'which', 'who'], 'สถานที่ → where'],
  ['He is the man ___ car was stolen.', ['whose', 'who', 'which'], 'รถของเขา → whose'],
  ['Do you know anyone ___ speaks Korean?', ['who', 'which', 'whose'], 'คน → who'],
]);

/* ======================= B2 ======================= */
L('B2', 'if2', '💭', 'If I had…, I would…', 'Second conditional', [
  ['*If* + past, … *would* + V', 'If I had money, I would buy a car.', 'สมมติสิ่งที่ไม่จริงในตอนนี้', 'wave'],
  ['If I *were* you, …', 'If I were you, I would apologize.', 'ให้คำแนะนำ · ใช้ were ได้กับทุกประธาน'],
  ['1st: If I win, I *will*…|2nd: If I won, I *would*…', 'If I won the lottery, I would travel the world.', 'แบบที่ 1 มีโอกาสจริง · แบบที่ 2 แค่สมมติ'],
  ['*could* = would be able to', 'If I had time, I could help you.', 'could = จะสามารถ', 'nod'],
], [
  ['If I ___ rich, I would buy a house.', ['were', 'am', 'will be'], 'สมมติ → were'],
  ['If she studied more, she ___ pass.', ['would', 'will', 'is'], 'would + V'],
  ['If I were you, I ___ take the job.', ['would', 'will', 'am'], 'would + V'],
  ['What would you do if you ___ a ghost?', ['saw', 'see', 'will see'], 'หลัง if ใช้ past'],
  ['If I had a car, I ___ drive you home.', ['could', 'can', 'will'], 'สามารถ → could'],
]);
L('B2', 'if3', '😔', 'If I had known…', 'Third conditional', [
  ['*If* + had V3, … *would have* V3', 'If I had studied, I would have passed.', 'สมมติย้อนอดีตที่ไม่ได้เกิดขึ้นจริง มักใช้แสดงความเสียดาย', 'wave'],
  ['If I *had known*,|I *would have* come.', 'If I had known, I would have come.', 'ตอนนั้นไม่รู้ เลยไม่ได้มา'],
  ["*wouldn't have* + V3", "If he hadn't run, he wouldn't have caught the bus.", 'ฝั่งผลเป็นปฏิเสธ'],
  ['*should have* V3 = น่าจะ…แล้ว', 'I should have listened to you.', 'เสียดาย หรือตำหนิสิ่งที่ผ่านมา', 'nod'],
], [
  ['If I had left earlier, I ___ the train.', ['would have caught', 'would catch', 'will catch'], 'would have + V3'],
  ['If she ___ harder, she would have won.', ['had tried', 'tried', 'has tried'], 'had + V3'],
  ["We wouldn't have got lost if we ___ a map.", ['had had', 'have', 'had have'], 'had + had'],
  ["I ___ told you. I'm sorry.", ['should have', 'should', 'must'], 'เสียดาย → should have'],
  ['If you had asked, I ___ helped.', ['would have', 'would', 'will have'], 'would have + V3'],
]);
L('B2', 'rep', '🗣️', 'เล่าคำพูด: He said…', 'Reported speech', [
  ['"I *am* tired."|→ He said he *was* tired.', 'He said he was tired.', 'เล่าคำพูดคนอื่น: ถอยเวลากลับไปหนึ่งขั้น', 'wave'],
  ['am/is → was · will → would|can → could', 'She said she would call me.', 'present → past · will → would · can → could'],
  ['*said* … / *told* + คน …', 'She told me she was busy.', 'said (that)… · told + คน + (that)…'],
  ['asked *if* … / asked *where* …', 'He asked if I was hungry.', 'เล่าคำถาม ไม่กลับประธานกับกริยา'],
  ['today → *that day*|tomorrow → *the next day*', 'He said he would come the next day.', 'คำบอกเวลาเปลี่ยนตามด้วย', 'nod'],
], [
  ['"I like pizza." → She said she ___ pizza.', ['liked', 'likes', 'like'], 'ถอยเวลา'],
  ['"I will help." → He said he ___ help.', ['would', 'will', 'can'], 'will → would'],
  ['He ___ me that he was leaving.', ['told', 'said', 'asked to'], 'told + คน'],
  ['"Are you OK?" → She asked ___ I was OK.', ['if', 'that', 'what'], 'คำถาม yes/no → if'],
  ['"I can swim." → He said he ___ swim.', ['could', 'can', 'would'], 'can → could'],
]);
L('B2', 'ppc', '⏳', 'have been + ing', 'Present perfect continuous', [
  ['have / has *been* + V-ing', 'I have been waiting for an hour.', 'ทำมาตั้งแต่อดีตจนถึงตอนนี้ เน้นความต่อเนื่อง', 'wave'],
  ['How long have you *been learning*?', "I've been learning English for two years.", 'ถามระยะเวลาที่ทำมา'],
  ['You look tired.|I *have been running*.', "I'm hot because I've been running.", 'ผลที่เห็นตอนนี้ จากกิจกรรมที่เพิ่งทำ'],
  ["I've *read* 3 books.|I've *been reading* all day.", "I've been reading all day.", 'perfect = ผลงาน / จำนวน · continuous = กระบวนการ', 'nod'],
], [
  ['She ___ for three hours.', ['has been studying', 'have been studying', 'is studying'], 'she → has been'],
  ['How long ___ you been waiting?', ['have', 'did', 'are'], 'have + been'],
  ['His eyes are red. He ___ crying.', ['has been', 'was being', 'have been'], 'ผลที่เห็นตอนนี้'],
  ["I've ___ five emails this morning.", ['written', 'been writing', 'writing'], 'นับจำนวน → perfect'],
  ["We've been ___ here since 2020.", ['living', 'lived', 'live'], 'been + ing'],
]);
L('B2', 'ded', '🔍', 'must be / can\'t be / might be', 'Modals of deduction', [
  ['*must be* = ต้องเป็นแน่ๆ', 'He must be tired. He worked all night.', 'มั่นใจมาก', 'wave'],
  ["*can't be* = ไม่มีทาง", "It can't be true!", 'มั่นใจว่าไม่ใช่'],
  ['*might / may / could be* = อาจจะ', 'She might be at home.', 'ไม่แน่ใจ ประมาณครึ่งๆ'],
  ['*must have* + V3 (อดีต)', 'The ground is wet. It must have rained.', 'คาดเดาเรื่องที่เกิดไปแล้ว', 'nod'],
], [
  ['He has three cars. He ___ rich.', ['must be', "can't be", 'must being'], 'มั่นใจว่ารวย'],
  ['She just ate. She ___ hungry.', ["can't be", 'must be', 'might being'], 'ไม่มีทางหิว'],
  ["I'm not sure. It ___ be in my bag.", ['might', 'must', "can't"], 'ไม่แน่ใจ'],
  ['The window is broken. Someone ___ it.', ['must have broken', 'must break', "can't break"], 'คาดเดาอดีต'],
  ["Don't knock. They ___ be sleeping.", ['may', 'must to', 'can'], 'อาจจะ'],
]);
L('B2', 'used', '🚬', 'used to / be used to', 'used to', [
  ['*used to* + V = เคย… (ตอนนี้ไม่แล้ว)', 'I used to smoke, but I stopped.', 'นิสัยหรือสภาพในอดีตที่เปลี่ยนไปแล้ว', 'wave'],
  ["*didn't use to*|*Did* you *use to*…?", 'Did you use to play football?', 'ปฏิเสธ/คำถามไม่มี d: use to'],
  ['*be used to* + V-ing = เคยชิน', "I'm used to getting up early.", 'ชินแล้ว'],
  ['*get used to* + V-ing = เริ่มชิน', "I'm getting used to the weather.", 'กำลังปรับตัว', 'nod'],
], [
  ['I ___ live in Chiang Mai, but now I live in Bangkok.', ['used to', 'am used to', 'use to'], 'เคย (ตอนนี้ไม่แล้ว)'],
  ["She's used to ___ spicy food.", ['eating', 'eat', 'ate'], 'be used to + ing'],
  ['Did you ___ have long hair?', ['use to', 'used to', 'using to'], 'หลัง did → use to'],
  ["It's hard, but I'm ___ used to the new job.", ['getting', 'used', 'be'], 'get used to'],
  ["He ___ drink coffee, but now he loves it.", ["didn't use to", "wasn't used", 'used not'], 'อดีตไม่ดื่ม'],
]);
L('B2', 'wish', '🌠', 'I wish…', 'Wishes', [
  ['I *wish* + past = อยากให้ (ตอนนี้)', 'I wish I had more time.', 'ตอนนี้ความจริงไม่เป็นแบบนั้น', 'wave'],
  ['I wish I *were* taller.', 'I wish I were taller.', 'ใช้ were กับทุกประธาน'],
  ['I wish + *had V3* = เสียดายอดีต', 'I wish I had studied harder.', 'เสียดายสิ่งที่ผ่านไปแล้ว'],
  ['I wish you *would* stop!', 'I wish you would stop talking.', 'อยากให้คนอื่นเลิกทำ (มักรำคาญ)'],
  ['*If only* … = I wish (แรงกว่า)', 'If only I had listened!', 'If only แสดงความเสียดายแรงกว่า', 'nod'],
], [
  ['I wish I ___ a car. (ตอนนี้ไม่มี)', ['had', 'have', 'will have'], 'wish + past'],
  ['I wish I ___ to the party yesterday.', ['had gone', 'went', 'would go'], 'เสียดายอดีต → had V3'],
  ['She wishes she ___ speak French.', ['could', 'can', 'will'], 'wish + could'],
  ['I wish it ___ stop raining.', ['would', 'will', 'is'], 'อยากให้เปลี่ยน → would'],
  ['If only I ___ rich!', ['were', 'am', 'be'], 'สมมติ → were'],
]);

/* ======================= C1 ======================= */
L('C1', 'inv', '🎩', 'Inversion: Never have I…', 'Inversion', [
  ['*Never have I* seen …', 'Never have I seen such a beautiful view.', 'ขึ้นต้นด้วยคำปฏิเสธ → กลับกริยาช่วยมาไว้หน้าประธาน ใช้เน้นหนักหรือภาษาทางการ', 'wave'],
  ['*Rarely* · *Seldom*|*Not only* … but also', 'Not only is he smart, but he is also kind.', 'คำอื่นที่ทำให้กลับกริยา'],
  ['*No sooner had* I … *than*|*Hardly had* I … *when*', 'No sooner had I arrived than it started to rain.', 'ทันทีที่… ก็…'],
  ['*Only after* … / *Not until* …', 'Only after the meeting did I understand.', 'กลับกริยาในประโยคหลัก'],
  ['*Should* you need help, …', 'Should you need any help, please call me.', '= If you need… แบบทางการ (ใช้บ่อยในอีเมลงาน)', 'nod'],
], [
  ['Never ___ such a mess.', ['have I seen', 'I have seen', 'I saw'], 'กลับกริยาช่วย'],
  ['Not only ___ late, but he also forgot the report.', ['was he', 'he was', 'he is'], 'กลับ was he'],
  ['No sooner had we sat down ___ the phone rang.', ['than', 'when', 'that'], 'No sooner … than'],
  ['Only later ___ the truth.', ['did I realize', 'I realized', 'I did realize'], 'กลับ did I'],
  ['___ you have any questions, contact us.', ['Should', 'Would', 'Unless'], 'ทางการ = If'],
]);
L('C1', 'mix', '🔀', 'Mixed conditionals', 'Mixed conditionals', [
  ['If + *had V3*, … *would* + V (ตอนนี้)', 'If I had taken the job, I would be rich now.', 'อดีตส่งผลถึงปัจจุบัน', 'wave'],
  ['If + *past*, … *would have* V3', "If I weren't afraid of flying, I would have gone.", 'นิสัยปัจจุบันส่งผลต่อเรื่องในอดีต'],
  ['*But for* / *Without* …', 'But for your help, I would have failed.', '= ถ้าไม่มี…'],
  ['*Provided that* · *As long as*', 'You can go, provided that you finish your work.', '= ตราบใดที่ / โดยมีเงื่อนไขว่า', 'nod'],
], [
  ['If I had studied medicine, I ___ a doctor now.', ['would be', 'would have been', 'will be'], 'ผลตอนนี้ → would be'],
  ["If she weren't so shy, she ___ to the party last night.", ['would have come', 'would come', 'came'], 'ผลอดีต → would have'],
  ['___ your advice, I would have made a mistake.', ['Without', 'Unless', 'If'], 'ถ้าไม่มี → Without'],
  ['You can borrow it as long as you ___ it back.', ['bring', 'will bring', 'brought'], 'as long as + present'],
  ['If we had left on time, we ___ stuck in traffic now.', ["wouldn't be", "wouldn't have been", "won't be"], 'now → would be'],
]);
L('C1', 'cleft', '🎯', 'What I need is… / It was… who', 'Cleft sentences', [
  ['*What* I need *is* a holiday.', 'What I need is a holiday.', 'เน้นส่วนสำคัญ: What + ประโยค + is …', 'wave'],
  ['*It was* Tom *who* broke it.', 'It was Tom who broke the window.', 'It is / was + ส่วนที่เน้น + who / that …'],
  ['*The reason why* … *is that* …', 'The reason why I left is that I was bored.', 'เน้นเหตุผล'],
  ['*All* I want *is* …', 'All I want is some peace.', '= สิ่งเดียวที่… คือ…', 'nod'],
], [
  ['___ I like about her is her honesty.', ['What', 'That', 'Which'], 'What + ประโยค + is'],
  ['It was in 2019 ___ we first met.', ['that', 'what', 'which'], 'It was … that'],
  ['All I need ___ a good sleep.', ['is', 'are', 'be'], 'All … is'],
  ['It ___ my brother who called.', ['was', 'were', 'did'], 'It was … who'],
  ['The reason ___ I came is to apologize.', ['why', 'what', 'because'], 'The reason why'],
]);
L('C1', 'part', '🚶‍♀️', 'Walking home, I saw…', 'Participle clauses', [
  ['*Walking* home, I saw a fox.', 'Walking home, I saw a fox.', '= While I was walking home · ประธานของสองส่วนต้องเป็นคนเดียวกัน', 'wave'],
  ['*Having finished* work, she left.', 'Having finished her work, she went home.', '= After she had finished · ทำเสร็จก่อนแล้วค่อยทำอีกอย่าง'],
  ['*Built* in 1900, the house …', 'Built in 1900, the house is very old.', '= Because it was built · ความหมายถูกกระทำ ใช้ V3'],
  ['~Walking home, the rain started~', 'Walking home, I got caught in the rain.', 'ผิดบ่อย: ฝนเดินกลับบ้านไม่ได้ ประธานต้องตรงกับคนที่ทำ', 'nod'],
], [
  ['___ the email, he closed his laptop.', ['Having sent', 'Sent', 'Having send'], 'ทำเสร็จก่อน → Having V3'],
  ['___ in simple English, the book is easy to read.', ['Written', 'Writing', 'Having writing'], 'ถูกเขียน → V3'],
  ['___ down the street, I met an old friend.', ['Walking', 'Walked', 'To walked'], 'ขณะเดิน → V-ing'],
  ['Not ___ what to say, she stayed silent.', ['knowing', 'known', 'know'], 'Not + V-ing'],
  ['___ by the noise, the baby started crying.', ['Woken', 'Waking', 'Having woke'], 'ถูกปลุก → V3'],
]);
L('C1', 'apass', '📰', 'It is said that… / He is said to…', 'Advanced passive', [
  ['*It is said that* he is rich.', 'It is said that he is very rich.', 'รายงานความเห็นแบบทางการ พบบ่อยในข่าวและรายงาน', 'wave'],
  ['He *is said to be* rich.', 'He is said to be rich.', 'ประธาน + be said / believed / thought + to V'],
  ['*is believed to have* + V3', 'The thief is believed to have left the country.', 'เรื่องที่เกิดไปแล้ว ใช้ to have + V3'],
  ['*have / get* something *done*', 'I had my hair cut yesterday.', 'จ้าง/ให้คนอื่นทำให้ (ไม่ได้ทำเอง)', 'nod'],
], [
  ['It ___ that the company will close.', ['is reported', 'reports', 'is report'], 'It is + V3 + that'],
  ['She is thought ___ the best student.', ['to be', 'be', 'being'], 'be thought + to V'],
  ['The ship is believed ___ in 1912.', ['to have sunk', 'to sink', 'sinking'], 'อดีต → to have V3'],
  ['I need to get my car ___.', ['repaired', 'repair', 'repairing'], 'get + ของ + V3'],
  ['He ___ to be living in Japan.', ['is said', 'said', 'says'], 'is said to'],
]);

/* Teacher scene for TALK.stageHTML */
const POSES = ['point', 'point', 'ok', 'point', 'raise'];
function story(g) {
  return {
    id: 'g-' + g.id, cast: { T: 'teacher' }, noBub: 1,
    lines: g.steps.map((s, i) => {
      const p = s[3] || POSES[i % POSES.length];
      return ['T', s[1], s[2], i ? { board: s[0], T: { p } } : { bg: 'classroom', lesson: 1, board: s[0], T: { x: 338, p, f: -1 } }];
    }),
  };
}
window.GRAM = { levels: LV, lessons: G, story };
})();
