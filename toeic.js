/* XD Learn TOEIC-style mock test: original questions written for this app (not real ETS items).
   Options are written with the correct answer first; the loader shuffles them with a fixed seed. */
window.TOEIC = window.TOEIC || {};
TOEIC.p1 = [
  { sc: { cast: { A: 'worker' }, bg: 'line', st: { state: 'broken' }, A: { x: 220, p: 'fix', hold: 'wrench', f: -1 } },
    o: ['A man is repairing a machine.', 'A man is putting on his jacket.', 'A man is carrying some boxes upstairs.', 'A man is cleaning a window.'] },
  { sc: { cast: { A: 'min', B: 'waiter' }, bg: 'restaurant', A: { x: 130, sit: 1, p: 'stand' }, B: { x: 290, p: 'give', hold: '!menu', f: -1 } },
    o: ['A server is handing a menu to a customer.', 'A woman is paying for her meal.', 'A server is clearing the tables.', 'Some people are cooking in a kitchen.'] },
  { sc: { cast: { A: 'jane' }, bg: 'library', A: { x: 200, p: 'read', hold: 'open-book' } },
    o: ['A girl is reading a book.', 'A girl is putting books in a box.', 'A girl is writing on a board.', 'A girl is standing in line.'] },
  { sc: { cast: { A: 'dad' }, bg: 'busstop', props: [['bus', 318, 156, 120, '', 0, 'b']], A: { x: 140, p: 'stand', bag: 1 } },
    o: ['A bus has stopped near a man.', 'A man is driving a bus.', 'A man is crossing a bridge.', 'Some cars are parked in a garage.'] },
  { sc: { cast: { A: 'hr' }, bg: 'office', A: { x: 110, p: 'phone', hold: 'mobile-phone' } },
    o: ['A woman is talking on the phone.', 'A woman is typing on a keyboard.', 'A woman is hanging a picture.', 'A woman is watering a plant.'] },
  { sc: { cast: { A: 'seller' }, bg: 'market', props: [['mango', 240, 168, 24], ['banana', 270, 168, 22]], A: { x: 318, p: 'stand', f: -1 } },
    o: ['Some fruit is on display at a stall.', 'A woman is buying some vegetables.', 'The market is closed for the day.', 'Some baskets are being loaded into a truck.'] },
];

TOEIC.p2 = [
  ['Where is the meeting being held?', 'In conference room B.', 'At three o\'clock.', 'Yes, I met him yesterday.'],
  ['When does the store open on Sundays?', 'At ten in the morning.', 'It\'s on Main Street.', 'Yes, it has a lot of stores.'],
  ['Who is in charge of the new project?', 'Ms. Lee from the sales team.', 'About two months.', 'It\'s a new product.'],
  ['Would you like some coffee?', 'Yes, please. With milk.', 'I like the café downstairs.', 'It was very expensive.'],
  ['How did you get to work today?', 'I took the train.', 'At eight thirty.', 'Yes, I work here.'],
  ['Why was the flight delayed?', 'Because of the bad weather.', 'To New York.', 'For about an hour, I think.'],
  ['Have you finished the sales report?', 'I\'ll send it this afternoon.', 'The sales were great.', 'Yes, he reported it.'],
  ['Could you help me move this desk?', 'Sure, where do you want it?', 'It\'s a wooden desk.', 'I moved last year.'],
  ['Which printer should I use?', 'The one by the window works best.', 'Ten copies, please.', 'Yes, it\'s printed.'],
  ['Isn\'t the train supposed to arrive at six?', 'It\'s running ten minutes late.', 'I train every morning.', 'Six tickets, please.'],
  ['How much does the conference cost to attend?', 'It\'s free for members.', 'About three hundred people.', 'In the main hall.'],
  ['Should we order lunch now or later?', 'Let\'s wait until Tom arrives.', 'I had a sandwich.', 'The order number is 25.'],
  ['Who left this umbrella here?', 'I think it\'s Maria\'s.', 'It\'s raining outside.', 'He left at five.'],
  ['What time does the bank close?', 'At four p.m. on weekdays.', 'Near the post office.', 'Yes, it\'s very close.'],
  ['Didn\'t you go to the training session?', 'No, I had a client meeting.', 'The train was crowded.', 'It\'s in the training room.'],
  ['Where can I find the user manual?', 'It\'s on the shared drive.', 'Manually, I think.', 'At the end of the month.'],
  ['When will the new computers be delivered?', 'Sometime next week.', 'They\'re very fast.', 'To the third floor.'],
  ['Why don\'t we take a short break?', 'Good idea. I\'m tired.', 'It broke last week.', 'Because it was short.'],
  ['How long have you worked at this company?', 'For almost five years.', 'It\'s a long building.', 'Very hard, usually.'],
  ['Do you know where Mr. Kim\'s office is?', 'It\'s at the end of the hall.', 'He knows a lot.', 'Yes, it\'s an office chair.'],
  ['Would you prefer a window or an aisle seat?', 'A window seat, please.', 'I can see the window.', 'The flight is full.'],
  ['Has the client signed the contract yet?', 'Not yet, but she will tomorrow.', 'Sign here, please.', 'The client is from Japan.'],
  ['What did you think of the presentation?', 'It was very clear.', 'I\'ll present it on Friday.', 'At the head office.'],
  ['Can I pay by credit card?', 'Of course. Please insert it here.', 'The card was beautiful.', 'Twenty dollars.'],
  ['Are you coming to the dinner party on Friday?', 'I wouldn\'t miss it.', 'Dinner was delicious.', 'On Friday night.'],
];

TOEIC.p3 = [
  { l: [['M', 'Hi, I ordered a printer from your website last week, but it hasn\'t arrived yet.'], ['W', 'I\'m sorry about that. Can I have your order number, please?'], ['M', 'Sure. It\'s 4-5-8-2.'], ['W', 'Thank you. It looks like the delivery was delayed because of the holiday. It should arrive tomorrow morning.']],
    q: [['What is the man calling about?', 'A late delivery', 'A broken printer', 'A wrong price', 'A job opening'], ['What does the woman ask for?', 'An order number', 'An address', 'A credit card', 'A receipt'], ['When will the item probably arrive?', 'Tomorrow morning', 'This afternoon', 'Next week', 'Today at noon']] },
  { l: [['W', 'Kevin, do you have a minute? I need help with the slides for tomorrow\'s presentation.'], ['M', 'Sure. What\'s the problem?'], ['W', 'The charts aren\'t showing the latest sales numbers.'], ['M', 'Oh, the data file was updated this morning. Let me send you the new version.']],
    q: [['What is the woman working on?', 'A presentation', 'A budget report', 'A job advertisement', 'A training schedule'], ['What problem does the woman mention?', 'Some numbers are out of date.', 'Her computer is broken.', 'A meeting was canceled.', 'She lost a file.'], ['What will the man do next?', 'Send a file', 'Call a client', 'Fix a projector', 'Book a room']] },
  { l: [['M', 'Excuse me, I\'d like to return this jacket. It\'s too small.'], ['W', 'Do you have the receipt?'], ['M', 'Yes, here it is. Do you have it in a larger size?'], ['W', 'Let me check. We have a large in blue, but not in black. Would that be okay?'], ['M', 'Blue is fine. I\'ll take it.']],
    q: [['Where does the conversation probably take place?', 'In a clothing store', 'In a restaurant', 'In a bank', 'At an airport'], ['What is the problem with the jacket?', 'It is the wrong size.', 'It is damaged.', 'It is the wrong color.', 'It is too expensive.'], ['What does the man decide to do?', 'Take a different color', 'Get a refund', 'Come back later', 'Order online']] },
  { l: [['W', 'Hello, this is Sunrise Hotel. How can I help you?'], ['M', 'Hi, I\'d like to book a room for two nights, from the twelfth to the fourteenth of May.'], ['W', 'Certainly. A standard room is ninety dollars a night, and that includes breakfast.'], ['M', 'Great. Is there parking at the hotel?'], ['W', 'Yes, parking is free for guests.']],
    q: [['Why is the man calling?', 'To make a reservation', 'To cancel a booking', 'To complain about a room', 'To ask for directions'], ['What is included in the price?', 'Breakfast', 'Dinner', 'An airport shuttle', 'A city tour'], ['What does the woman say about parking?', 'It is free for guests.', 'It is full.', 'It costs ten dollars.', 'It is across the street.']] },
  { l: [['M', 'Lisa, the machine on line three stopped again this morning.'], ['W', 'Again? That\'s the second time this week. Did you call the technician?'], ['M', 'Yes, but he can\'t come until Thursday.'], ['W', 'Then let\'s move the orders to line two for now. We can\'t be late with the delivery.']],
    q: [['Where do the speakers probably work?', 'At a factory', 'At a hospital', 'At a school', 'At a travel agency'], ['What is the problem?', 'A machine keeps stopping.', 'A worker is sick.', 'Some parts are missing.', 'A delivery was lost.'], ['What does the woman suggest?', 'Using another production line', 'Buying a new machine', 'Canceling the orders', 'Calling a different technician']] },
  { l: [['W', 'Are you going to the company picnic on Saturday?'], ['M', 'I want to, but I\'m not sure about the weather. The forecast says it might rain.'], ['W', 'Don\'t worry. If it rains, they\'ll move it to the community center.'], ['M', 'Oh, good. In that case, I\'ll bring my kids.']],
    q: [['What are the speakers discussing?', 'A company event', 'A business trip', 'A new manager', 'A sports game'], ['What is the man worried about?', 'The weather', 'The cost', 'The location', 'His schedule'], ['What will the man probably do?', 'Attend with his children', 'Stay at home', 'Work on Saturday', 'Buy an umbrella']] },
  { l: [['M', 'Good morning. I have an appointment with Dr. Patel at ten.'], ['W', 'Let me see. Mr. Wong? Please fill in this form and have a seat.'], ['M', 'How long will I have to wait?'], ['W', 'The doctor is running about fifteen minutes behind schedule. Sorry about that.']],
    q: [['Where are the speakers?', 'At a medical clinic', 'At a bank', 'At a library', 'At a post office'], ['What does the woman ask the man to do?', 'Complete a form', 'Show his ID', 'Pay a fee', 'Come back later'], ['Why will the man have to wait?', 'The doctor is behind schedule.', 'The office is closed.', 'He arrived early.', 'His file is missing.']] },
  { l: [['W', 'Hi, Tom. I heard you\'re moving to the Bangkok office.'], ['M', 'That\'s right. I start there next month as the new marketing manager.'], ['W', 'Congratulations! Have you found an apartment yet?'], ['M', 'Not yet. I\'m going there this weekend to look at a few places.']],
    q: [['What is the man going to do next month?', 'Start a new position', 'Take a vacation', 'Retire', 'Open a store'], ['What department will the man work in?', 'Marketing', 'Accounting', 'Human resources', 'Engineering'], ['What will the man do this weekend?', 'Look at apartments', 'Have a party', 'Visit his parents', 'Attend a workshop']] },
  { l: [['M', 'I\'d like two tickets for the seven o\'clock show, please.'], ['W', 'I\'m sorry, the seven o\'clock show is sold out. We have seats for nine fifteen.'], ['M', 'That\'s a little late. Are there any shows tomorrow evening?'], ['W', 'Yes, there\'s one at six thirty with plenty of seats.'], ['M', 'Okay, two for tomorrow at six thirty, then.']],
    q: [['Where does the conversation take place?', 'At a ticket counter', 'At a restaurant', 'At a train station', 'At a museum'], ['What problem does the woman mention?', 'A show is sold out.', 'A show was canceled.', 'The prices have increased.', 'A machine is broken.'], ['When will the man probably see the show?', 'Tomorrow at six thirty', 'Tonight at nine fifteen', 'Tonight at seven', 'This weekend']] },
  { l: [['W', 'Our team lunch is on Friday. Can you choose a restaurant?'], ['M', 'Sure. How many people are coming?'], ['W', 'About twelve. And remember, two people don\'t eat meat.'], ['M', 'Then I\'ll book the Italian place near the station. They have lots of vegetarian dishes.']],
    q: [['What is the man asked to do?', 'Choose a restaurant', 'Order supplies', 'Write an invitation', 'Plan a trip'], ['How many people will attend?', 'About twelve', 'About twenty', 'Two', 'Six'], ['Why does the man choose the Italian restaurant?', 'It has vegetarian food.', 'It is cheap.', 'It is new.', 'It has a private room.']] },
  { l: [['M', 'Hi, I can\'t log in to my computer. It says my password has expired.'], ['W', 'No problem. I can reset it for you. What\'s your employee number?'], ['M', 'It\'s 2-0-7-1.'], ['W', 'Okay. I\'ve sent a temporary password to your phone. Please change it when you log in.']],
    q: [['Who most likely is the woman?', 'An IT support worker', 'A receptionist', 'A sales manager', 'A delivery driver'], ['What is the man\'s problem?', 'He cannot log in.', 'His phone is broken.', 'He lost his ID card.', 'His email is full.'], ['What does the woman ask the man to do?', 'Change his password', 'Restart his computer', 'Visit her office', 'Call again later']] },
  { l: [['W', 'Excuse me, does this bus go to the airport?'], ['M', 'No, this one goes to the city center. You need the number fifteen.'], ['W', 'Where can I catch it?'], ['M', 'Across the street, in front of the bank. It comes every twenty minutes.']],
    q: [['Where does the woman want to go?', 'To the airport', 'To the city center', 'To a bank', 'To a hotel'], ['What bus should the woman take?', 'Number fifteen', 'Number five', 'Number fifty', 'Number twenty'], ['How often does the bus come?', 'Every twenty minutes', 'Every hour', 'Every five minutes', 'Twice a day']] },
  { l: [['M', 'Sarah, the customer survey results are in.'], ['W', 'Great. What did people say about our new delivery service?'], ['M', 'Most of them liked it, but many said the prices are too high.'], ['W', 'Hmm. Let\'s discuss lowering the fee at Monday\'s meeting.']],
    q: [['What are the speakers discussing?', 'Survey results', 'A job interview', 'A new office', 'A holiday schedule'], ['What did many customers complain about?', 'High prices', 'Slow delivery', 'Rude staff', 'Damaged items'], ['What will happen on Monday?', 'A meeting', 'A product launch', 'A sale', 'A training session']] },
];

TOEIC.p4 = [
  { t: 'Attention, shoppers. The store will be closing in fifteen minutes. Please bring your items to the checkout counters at the front of the store. Also, don\'t forget that our weekend sale starts tomorrow. All kitchen products will be thirty percent off. Thank you for shopping with us.',
    q: [['Where is the announcement being made?', 'In a store', 'On a train', 'At a museum', 'At an airport'], ['What will happen in fifteen minutes?', 'The store will close.', 'A sale will end.', 'A new store will open.', 'A delivery will arrive.'], ['What will be on sale tomorrow?', 'Kitchen products', 'Clothing', 'Electronics', 'Garden tools']] },
  { t: 'Good morning, everyone, and welcome to your first day at Green Tech. My name is Anna, and I\'m the training manager. This morning, you\'ll get your ID cards and a tour of the building. After lunch, you will meet your team leaders. Please keep your ID card with you at all times.',
    q: [['Who are the listeners?', 'New employees', 'Customers', 'Tourists', 'Students'], ['What will the listeners do this morning?', 'Take a tour', 'Meet their team leaders', 'Have an interview', 'Sign a contract'], ['What are the listeners asked to do?', 'Carry their ID cards', 'Arrive early', 'Turn off their phones', 'Bring their lunch']] },
  { t: 'Hello, this is Mark from City Dental Clinic calling for Ms. Garcia. I\'m calling to remind you of your appointment tomorrow at two p.m. Please arrive ten minutes early to fill in some forms. If you need to change the time, please call us at 555-0182. Thank you.',
    q: [['Why is the speaker calling?', 'To remind someone of an appointment', 'To sell a product', 'To cancel a meeting', 'To ask for payment'], ['What time is the appointment?', 'Two p.m.', 'Ten a.m.', 'Twelve p.m.', 'Four p.m.'], ['What is the listener asked to do?', 'Arrive early', 'Bring a friend', 'Send an email', 'Pay in advance']] },
  { t: 'And now for the weather. It will be sunny and hot this morning, with temperatures reaching thirty-five degrees. However, heavy rain is expected in the late afternoon, so take an umbrella if you are going out. Tomorrow will be cooler and cloudy.',
    q: [['What will the weather be like this morning?', 'Sunny and hot', 'Rainy', 'Cold and windy', 'Snowy'], ['What does the speaker recommend?', 'Taking an umbrella', 'Staying at home', 'Wearing a coat', 'Driving carefully'], ['What will the weather be like tomorrow?', 'Cooler and cloudy', 'Very hot', 'Sunny', 'Stormy']] },
  { t: 'Ladies and gentlemen, welcome aboard Flight 208 to Singapore. Our flight time today will be about two hours and thirty minutes. In a few minutes, we will serve drinks and a light meal. Please keep your seat belts fastened while you are seated. We hope you enjoy the flight.',
    q: [['Where is the speaker?', 'On an airplane', 'On a bus', 'In a hotel', 'In a restaurant'], ['How long is the flight?', 'About two and a half hours', 'About one hour', 'About five hours', 'About thirty minutes'], ['What will happen in a few minutes?', 'Food will be served.', 'The plane will land.', 'A movie will start.', 'Passengers will change seats.']] },
  { t: 'Thank you all for coming to today\'s safety meeting. As you know, we had two small accidents in the warehouse last month. From next Monday, everyone must wear safety shoes and gloves in the warehouse. New safety shoes will be given out on Friday at the main office.',
    q: [['What is the main topic of the talk?', 'Workplace safety', 'A new product', 'A holiday party', 'Sales results'], ['What happened last month?', 'There were some accidents.', 'A new warehouse opened.', 'A manager retired.', 'Prices went up.'], ['What will happen on Friday?', 'Safety shoes will be handed out.', 'The warehouse will close.', 'A test will be given.', 'New staff will start.']] },
  { t: 'Welcome to the City History Museum. Our guided tour begins in five minutes at the main entrance. The tour lasts about one hour and is free with your ticket. Please note that taking photos is not allowed in the second-floor gallery. The museum café is open until five p.m.',
    q: [['Where is the announcement being made?', 'At a museum', 'At a school', 'At a theater', 'At a hospital'], ['How long does the tour last?', 'About one hour', 'About five minutes', 'About two hours', 'All day'], ['What is not allowed in the second-floor gallery?', 'Taking photos', 'Eating food', 'Talking loudly', 'Touching the walls']] },
  { t: 'Hi, Jenny. It\'s Paul from accounting. I\'m looking at the travel expense report you sent yesterday. It looks good, but the hotel receipt is missing. Could you scan it and email it to me by Wednesday? Then I can send your payment on Friday. Thanks.',
    q: [['What department does the speaker work in?', 'Accounting', 'Sales', 'Human resources', 'Maintenance'], ['What is missing from the report?', 'A hotel receipt', 'A signature', 'A flight ticket', 'A taxi bill'], ['What will happen on Friday?', 'A payment will be sent.', 'A trip will start.', 'A meeting will be held.', 'A report will be printed.']] },
  { t: 'Good evening, and welcome to our annual awards dinner. Tonight we celebrate the hard work of our staff. Our first award goes to the employee with the best customer reviews this year. After the awards, dinner will be served, and there will be live music until ten o\'clock.',
    q: [['What kind of event is taking place?', 'An awards dinner', 'A job fair', 'A training course', 'A product launch'], ['What is the first award for?', 'The best customer reviews', 'The most sales', 'The longest service', 'The best new idea'], ['What will happen after the awards?', 'Dinner will be served.', 'A speech will be given.', 'Guests will go home.', 'Photos will be taken.']] },
  { t: 'This is a message for all residents of Park Tower. On Thursday from nine a.m. to noon, the water will be turned off for repairs. Please store some water before Thursday morning. We are sorry for any trouble this may cause. If you have questions, please contact the building office.',
    q: [['Who is the message for?', 'People living in a building', 'Hotel guests', 'Office workers', 'Students'], ['What will happen on Thursday?', 'The water will be turned off.', 'The elevator will be repaired.', 'The building will be painted.', 'A party will be held.'], ['What are listeners asked to do?', 'Store some water', 'Leave the building', 'Pay a fee', 'Attend a meeting']] },
];
/* Reading: Part 5 [sentence, correct, wrong, wrong, wrong, Thai note] */
TOEIC.p5 = [
  ['The manager asked all staff to ___ the meeting on time.', 'attend', 'attending', 'attendance', 'attended', 'หลัง to ใช้กริยาช่องที่ 1 (to + V1)'],
  ['Ms. Tan has worked for the company ___ 2015.', 'since', 'for', 'during', 'from', 'since + จุดเวลาที่เริ่ม ใช้กับ Present Perfect'],
  ['Please submit your report ___ Friday afternoon.', 'by', 'until', 'on', 'at', 'by = ภายใน (กำหนดส่ง)'],
  ['The new software is much ___ than the old one.', 'faster', 'fast', 'fastest', 'more fast', 'เปรียบเทียบสองสิ่งใช้ -er + than'],
  ['All visitors must sign in at the ___ desk.', 'reception', 'receive', 'receptive', 'receiving', 'ตำแหน่งนี้ต้องการคำนามขยายคำนาม: reception desk'],
  ['If the weather ___ good tomorrow, we will have the picnic outside.', 'is', 'will be', 'was', 'were', 'If แบบที่ 1: If + Present Simple, will + V1'],
  ['The package was delivered ___ to the wrong address.', 'accidentally', 'accident', 'accidental', 'accidents', 'ขยายกริยาใช้คำกริยาวิเศษณ์ (-ly)'],
  ['Mr. Lee is responsible ___ training new employees.', 'for', 'of', 'with', 'to', 'responsible for = รับผิดชอบต่อ'],
  ['Neither the manager ___ his assistant was at the office.', 'nor', 'or', 'and', 'but', 'neither ... nor ...'],
  ['The conference room ___ cleaned every evening.', 'is', 'are', 'cleans', 'cleaning', 'Passive: is + V3 (ประธานเอกพจน์)'],
  ['We need to hire someone ___ can speak Japanese.', 'who', 'which', 'whose', 'whom', 'who แทนคนที่เป็นประธาน'],
  ['The factory produces ___ two thousand units a day.', 'approximately', 'approximate', 'approximation', 'approximated', 'ขยายตัวเลขใช้คำกริยาวิเศษณ์'],
  ['Customers can return items ___ thirty days of purchase.', 'within', 'between', 'among', 'along', 'within = ภายในช่วงเวลา'],
  ['The CEO ___ a speech at the opening ceremony next week.', 'will give', 'gave', 'gives', 'has given', 'next week = อนาคต'],
  ['Please read the instructions ___ before using the machine.', 'carefully', 'careful', 'care', 'carefulness', 'ขยายกริยา read ใช้ adverb'],
  ['The price of the tickets ___ lunch and a city tour.', 'includes', 'include', 'including', 'are included', 'ประธานคือ The price (เอกพจน์)'],
  ['She was promoted because of her ___ work.', 'excellent', 'excellence', 'excel', 'excellently', 'ขยายคำนาม work ใช้คุณศัพท์'],
  ['The meeting has been ___ until next Tuesday.', 'postponed', 'postpone', 'postponing', 'postponement', 'has been + V3 (Passive)'],
  ['___ the heavy rain, the event was a great success.', 'Despite', 'Although', 'Because', 'However', 'Despite + คำนาม = แม้ว่า'],
  ['Our office is located ___ the bank and the post office.', 'between', 'among', 'through', 'across', 'between A and B'],
  ['Mr. Green asked me ___ the documents to the client.', 'to send', 'send', 'sending', 'sent', 'ask + someone + to V1'],
  ['This is the ___ hotel in the city.', 'most expensive', 'more expensive', 'expensiver', 'expensive than', 'ขั้นสุดใช้ the most + adj ยาว'],
  ['Applicants should have at least three years of ___ in sales.', 'experience', 'experienced', 'experiencing', 'experiment', 'ต้องการคำนาม: years of experience'],
  ['The shop is closed on Sundays, ___ it opens late on Fridays.', 'but', 'so', 'because', 'or', 'but = แต่ (ข้อมูลตรงข้าม)'],
  ['Employees are not allowed ___ in the building.', 'to smoke', 'smoke', 'smoking', 'smoked', 'be allowed to + V1'],
  ['The report must be checked ___ it is sent to the director.', 'before', 'during', 'while', 'since', 'before = ก่อนที่'],
  ['I look forward to ___ from you soon.', 'hearing', 'hear', 'heard', 'be heard', 'look forward to + V-ing'],
  ['The company\'s profits rose ___ by ten percent last year.', 'sharply', 'sharp', 'sharpen', 'sharpness', 'ขยายกริยา rose ใช้ adverb'],
  ['Each department ___ its own budget.', 'has', 'have', 'having', 'are having', 'Each + คำนามเอกพจน์ → has'],
  ['Please contact ___ if you have any questions.', 'us', 'we', 'our', 'ours', 'หลังกริยาใช้สรรพนามกรรม'],
];

/* Part 6: text with [1]..[4] blanks; q: [correct, wrong, wrong, wrong] */
TOEIC.p6 = [
  { title: 'Email', t: 'To: All staff\nFrom: Office Manager\nSubject: Parking\n\nStarting next Monday, the parking lot behind the building will be [1] for repairs. During this time, staff may park at the shopping center across the street. The center has [2] to give us thirty free spaces. Please [3] your staff card on the dashboard of your car. [4]',
    q: [['closed', 'close', 'closing', 'closes'], ['agreed', 'agree', 'agreeing', 'agreement'], ['display', 'displays', 'displayed', 'displaying'], ['The repairs should be finished in two weeks.', 'The shopping center sells many products.', 'Thank you for coming to the interview.', 'Our new menu will start next month.']] },
  { title: 'Notice', t: 'Dear Customers,\n\nThank you for shopping at Fresh Market. We are [1] to announce that our store will now be open twenty-four hours a day. In addition, we have added a new bakery section, [2] fresh bread is baked every morning. [3], all members will receive a ten percent discount on bakery items this month. [4]',
    q: [['pleased', 'please', 'pleasing', 'pleasure'], ['where', 'which', 'what', 'who'], ['Also', 'However', 'Instead', 'Otherwise'], ['We hope to see you soon.', 'Our parking lot is closed.', 'The job was filled last week.', 'Please return the form by Friday.']] },
  { title: 'Letter', t: 'Dear Mr. Brown,\n\nThank you for applying for the position of sales assistant. We were very [1] with your experience. We would like to invite you to an interview on Thursday, June 5, at 10 a.m. [2] Please bring a copy of your ID card and any certificates you have. If this time is not [3], please call me at 555-0199 to choose another date. We look forward to [4] you.\n\nSincerely,\nKaren Smith, HR Manager',
    q: [['impressed', 'impress', 'impressive', 'impression'], ['The interview will take about thirty minutes.', 'Our company was started in a garage.', 'The sales assistant left yesterday.', 'You can pay by credit card.'], ['convenient', 'convenience', 'conveniently', 'convene'], ['meeting', 'meet', 'met', 'be met']] },
  { title: 'Article', t: 'City to Open New Library\n\nThe city will open a new public library on Green Street next month. The building has three floors and [1] more than 50,000 books. It will also offer free Wi-Fi and a quiet study room for students. [2] The library will be open from 8 a.m. to 8 p.m. every day [3] Monday. City officials say the project was finished on time and [4] budget.',
    q: [['holds', 'hold', 'holding', 'held'], ['Children\'s story time will be held every Saturday morning.', 'The old bridge will be closed next year.', 'Tickets are available at the train station.', 'The restaurant serves Italian food.'], ['except', 'besides', 'without', 'unless'], ['under', 'below', 'beneath', 'down']] },
];

/* Part 7 single passages */
TOEIC.p7s = [
  { title: 'Advertisement', t: 'SUMMER SALE at Home Plus!\nJuly 1–15 only\n• 20% off all furniture\n• Buy one lamp, get one free\n• Free delivery on orders over $200\nOpen 9 a.m. – 9 p.m. daily. Members get an extra 5% off.',
    q: [['What is being advertised?', 'A store sale', 'A new restaurant', 'A job opening', 'A music festival'], ['What is offered with lamps?', 'A second lamp for free', 'Free delivery', 'A 20% discount', 'A gift card'], ['Who can get an extra discount?', 'Members', 'New customers', 'Students', 'Online shoppers']] },
  { title: 'Text message chain', t: 'Mike (9:05): Hi Sara, I\'m stuck in traffic. I\'ll be 20 minutes late for the client meeting.\nSara (9:07): No problem. I\'ll start with the product demo.\nMike (9:08): Thanks. The price list is in the blue folder on my desk.\nSara (9:10): Got it. See you soon.',
    q: [['Why will Mike be late?', 'He is in heavy traffic.', 'He missed his train.', 'He is sick.', 'He forgot the meeting.'], ['What will Sara do first?', 'Show a product demonstration', 'Call the client', 'Print a report', 'Cancel the meeting'], ['Where is the price list?', 'In a folder on Mike\'s desk', 'In Sara\'s email', 'In the meeting room', 'In Mike\'s car']] },
  { title: 'Notice', t: 'ELEVATOR MAINTENANCE\nThe elevators in Building A will be out of service on Saturday, March 8, from 8 a.m. to 4 p.m. Please use the stairs or the elevators in Building B. We apologize for the inconvenience.\n— Building Management',
    q: [['What is the notice about?', 'Elevator repairs', 'A fire drill', 'A new building', 'Parking rules'], ['How long will the work take?', 'Eight hours', 'Four hours', 'Two days', 'One week']] },
  { title: 'Email', t: 'To: David Chen\nFrom: Laura Kim\nSubject: Your order #3391\n\nDear Mr. Chen,\nThank you for your order of 50 office chairs. Unfortunately, the black chairs are out of stock until May 20. We can send gray chairs now at the same price, or the black chairs after May 20. Please let us know which you prefer by replying to this email.\nBest regards,\nLaura Kim, Customer Service',
    q: [['Why did Ms. Kim write the email?', 'To report a problem with an order', 'To ask for a payment', 'To offer a job', 'To cancel a meeting'], ['What is true about the black chairs?', 'They are not available now.', 'They are more expensive.', 'They were damaged.', 'They were delivered.'], ['What is Mr. Chen asked to do?', 'Choose an option', 'Call the store', 'Pay a deposit', 'Visit the warehouse']] },
  { title: 'Schedule', t: 'Green Valley Training Center — Workshop Schedule\nMon 9:00  Time Management (Room 1)\nTue 13:00  Customer Service (Room 3)\nWed 9:00  Excel for Beginners (Computer Lab)\nThu 14:00  Leadership Skills (Room 1)\nAll workshops last three hours. Sign up at the front desk.',
    q: [['Where will the Excel workshop be held?', 'In the computer lab', 'In Room 1', 'In Room 3', 'At the front desk'], ['How long is each workshop?', 'Three hours', 'One hour', 'Half a day', 'Two days'], ['How can people join a workshop?', 'By signing up at the front desk', 'By sending an email', 'By calling the center', 'By paying online']] },
  { title: 'Job advertisement', t: 'WANTED: Maintenance Technician\nSun Electronics is looking for a full-time maintenance technician for our factory in Rayong.\nRequirements: vocational certificate in electrical or mechanical work, 2+ years of experience, able to work shifts.\nBenefits: free lunch, transport, health insurance.\nSend your résumé to jobs@sunelec.example by April 30.',
    q: [['What job is advertised?', 'Maintenance technician', 'Sales manager', 'Office assistant', 'Truck driver'], ['What is required?', 'At least two years of experience', 'A university degree', 'Japanese language skills', 'A driving license'], ['What is NOT mentioned as a benefit?', 'A yearly bonus', 'Free lunch', 'Transport', 'Health insurance'], ['By when should applicants apply?', 'April 30', 'April 3', 'March 30', 'May 30']] },
  { title: 'Memo', t: 'MEMO\nTo: All employees\nFrom: Human Resources\nRe: Company holiday\n\nThe office will be closed on Friday, October 13, for the company\'s 20th anniversary. All employees are invited to a celebration lunch at the Riverside Hotel at noon. Please tell your manager by October 6 if you will attend.',
    q: [['Why will the office be closed?', 'For a company anniversary', 'For a national holiday', 'For repairs', 'For a training day'], ['What are employees asked to do by October 6?', 'Tell their manager if they will attend', 'Buy a ticket', 'Finish a report', 'Book a hotel room'], ['Where will the lunch be held?', 'At a hotel', 'At the office', 'At a park', 'At a restaurant downtown']] },
  { title: 'Online review', t: '★★★★☆ "Great food, slow service"\nI had dinner at Bella Pasta last Saturday with my family. The pizza and salads were excellent, and the prices were fair. However, we waited almost 40 minutes for our food because the restaurant was very busy. I recommend booking a table and arriving early on weekends.\n— Tom R.',
    q: [['What did Tom like about the restaurant?', 'The food', 'The service', 'The parking', 'The music'], ['What problem did Tom have?', 'He waited a long time.', 'His food was cold.', 'His bill was wrong.', 'The restaurant was closed.'], ['What does Tom suggest?', 'Booking a table', 'Ordering takeout', 'Going on weekdays only', 'Trying the dessert']] },
  { title: 'Invoice', t: 'INVOICE #A-207 — Bright Print Shop\nCustomer: Lee Trading Co.\n500 business cards ........ $45\n200 color flyers ............ $60\nDelivery ........................ $10\nTotal ............................ $115\nPayment due: within 14 days. 2% discount if paid within 7 days.',
    q: [['What did Lee Trading Co. order?', 'Printed materials', 'Office furniture', 'Computers', 'Food'], ['How much is the delivery fee?', '$10', '$45', '$60', '$115'], ['How can the customer get a discount?', 'By paying within seven days', 'By ordering more cards', 'By picking up the order', 'By using a coupon']] },
  { title: 'Instructions', t: 'How to use the coffee machine\n1. Put your cup under the spout.\n2. Choose a drink size: small, medium or large.\n3. Press the START button.\nNote: Please clean the drip tray at the end of each day. If the red light flashes, the water tank is empty.',
    q: [['What should users do first?', 'Put a cup under the spout', 'Press START', 'Clean the drip tray', 'Fill the water tank'], ['What does a flashing red light mean?', 'The water tank is empty.', 'The coffee is ready.', 'The machine is too hot.', 'The cup is too small.']] },
];

/* Part 7 multiple passages (5 questions each) */
TOEIC.p7m = [
  { texts: [
      { title: 'Advertisement', t: 'Sky Fitness Club — Membership Plans\nBasic: $30/month — gym only\nPlus: $45/month — gym + swimming pool\nPremium: $60/month — gym + pool + 4 personal training sessions\nSign up before June 30 and get your first month free!' },
      { title: 'Email', t: 'To: info@skyfitness.example\nFrom: Nina Park\nDate: June 25\n\nHello, I would like to join your club. I mainly want to swim, but I don\'t need a personal trainer. Can I start on July 1? Also, is there parking for members?\nThanks, Nina' }],
    q: [['How much does the Plus plan cost?', '$45 a month', '$30 a month', '$60 a month', '$15 a month'], ['Which plan will Nina most likely choose?', 'Plus', 'Basic', 'Premium', 'None'], ['Why will Nina probably get a free month?', 'She is signing up before June 30.', 'She is a student.', 'She is bringing a friend.', 'She is paying for a year.'], ['What does Nina ask about?', 'Parking', 'Opening hours', 'Towels', 'Classes for children'], ['When does Nina want to start?', 'July 1', 'June 25', 'June 30', 'August 1']] },
  { texts: [
      { title: 'Notice', t: 'Annual Staff Survey\nPlease complete the online survey by November 15. Your answers are anonymous. Everyone who completes the survey will get a $10 lunch coupon for the company cafeteria.' },
      { title: 'Email', t: 'To: HR Department\nFrom: James Wong\nDate: November 17\n\nHi, I finished the staff survey this morning, but I didn\'t receive a lunch coupon. I was on a business trip until November 16, so I couldn\'t do it earlier. Can I still get the coupon?\nJames' },
      { title: 'Reply', t: 'To: James Wong\nFrom: HR Department\n\nHi James, thank you for completing the survey. Because you were traveling, we will make an exception. Please pick up your coupon at the HR office on the second floor any time this week.\nBest, Amy' }],
    q: [['What is the deadline for the survey?', 'November 15', 'November 16', 'November 17', 'November 30'], ['What do people get for completing the survey?', 'A lunch coupon', 'A day off', 'Cash', 'A gift box'], ['Why did James finish the survey late?', 'He was on a business trip.', 'He was sick.', 'He forgot about it.', 'The website was down.'], ['What does Amy agree to do?', 'Give James a coupon', 'Extend the deadline for everyone', 'Send James money', 'Call James\'s manager'], ['Where is the HR office?', 'On the second floor', 'On the first floor', 'Next to the cafeteria', 'In another building']] },
  { texts: [
      { title: 'Web page', t: 'Easy Rent Cars — Bangkok Airport\nSmall car: 900 baht/day\nFamily car (7 seats): 1,500 baht/day\nVan (12 seats): 2,200 baht/day\nAll rentals include insurance. Child seats: 100 baht/day.' },
      { title: 'Booking form', t: 'Name: Robert Lee\nPick-up: March 3, 10:00\nReturn: March 6, 10:00\nVehicle: Family car\nExtras: 2 child seats\nNumber of travelers: 2 adults, 3 children' }],
    q: [['Where is Easy Rent Cars located?', 'At an airport', 'At a train station', 'In a hotel', 'In a shopping mall'], ['How many days will Mr. Lee rent the car?', 'Three', 'Two', 'Four', 'Six'], ['What is included in all rentals?', 'Insurance', 'Fuel', 'A driver', 'A GPS'], ['How much will the child seats cost per day in total?', '200 baht', '100 baht', '300 baht', '500 baht'], ['Why did Mr. Lee probably choose a family car?', 'He is traveling with five people.', 'It is the cheapest option.', 'He needs to carry furniture.', 'He wants a car with a driver.']] },
  { texts: [
      { title: 'Article', t: 'Local Bakery Wins Award\nSweet Corner Bakery won "Best Bakery in Chiang Mai" this year. The owner, Mali Sorn, opened the shop ten years ago with just one oven. Today the bakery has 15 employees and sells more than 1,000 pastries a day. Ms. Sorn plans to open a second shop near the university next spring.' },
      { title: 'Email', t: 'To: Mali Sorn\nFrom: Peter Hall, Hall Coffee Supply\n\nDear Ms. Sorn,\nCongratulations on your award! I read about your plans for a new shop. Our company supplies coffee beans and machines to many cafés. Would you be interested in adding a coffee bar to your new store? I would be happy to visit you next week to discuss it.\nPeter Hall' }],
    q: [['What is the article mainly about?', 'A bakery that won an award', 'A new university', 'A cooking class', 'A coffee festival'], ['How long has the bakery been open?', 'Ten years', 'One year', 'Fifteen years', 'Five years'], ['Where will the second shop probably be?', 'Near the university', 'At the airport', 'In Bangkok', 'Next to the first shop'], ['Why did Mr. Hall write to Ms. Sorn?', 'To offer his company\'s products', 'To apply for a job', 'To order pastries', 'To write an article'], ['What does Mr. Hall want to do next week?', 'Visit Ms. Sorn', 'Send a contract', 'Open a café', 'Attend a ceremony']] },
  { texts: [
      { title: 'Schedule', t: 'Riverside Ferry Timetable (weekdays)\nPier 1 → Pier 5: 7:00, 7:30, 8:00, then every hour until 18:00\nTravel time: 25 minutes\nWeekends: first boat at 9:00\nFare: 20 baht (students 10 baht)' },
      { title: 'Text message', t: 'Ploy (7:10, Monday): Hi Ken, I\'m at Pier 1 now. I just missed the 7:00 boat! I\'ll take the next one. Can you tell the teacher I\'ll be a little late for our 7:45 class at the school near Pier 5?' }],
    q: [['How long does the ferry take from Pier 1 to Pier 5?', '25 minutes', '30 minutes', 'One hour', '20 minutes'], ['When will Ploy most likely leave Pier 1?', 'At 7:30', 'At 7:00', 'At 8:00', 'At 9:00'], ['What time will Ploy probably arrive at Pier 5?', 'At 7:55', 'At 7:25', 'At 8:25', 'At 8:00'], ['How much does Ploy probably pay if she is a student?', '10 baht', '20 baht', '25 baht', '5 baht'], ['What does Ploy ask Ken to do?', 'Tell the teacher she will be late', 'Wait for her at the pier', 'Buy her a ticket', 'Bring her book']] },
];
/* shuffle options with a fixed seed so the right answer is spread over A–D */
(() => {
  let seed = 20261207; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const mix = opts => { const idx = opts.map((_, k) => k); for (let k = idx.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [idx[k], idx[j]] = [idx[j], idx[k]]; } return { o: idx.map(k => opts[k]), a: idx.indexOf(0) }; };
  const Q = []; let gid = 0;
  TOEIC.p1.forEach((x, k) => { const m = mix(x.o); Q.push({ p: 1, g: 'p1-' + k, pic: x.sc, o: m.o, a: m.a }); });
  TOEIC.p2.forEach((x, k) => { const m = mix(x.slice(1)); Q.push({ p: 2, g: 'p2-' + k, say: x[0], o: m.o, a: m.a }); });
  TOEIC.p3.forEach((c, k) => c.q.forEach(q => { const m = mix(q.slice(1)); Q.push({ p: 3, g: 'p3-' + k, conv: c.l, s: q[0], o: m.o, a: m.a }); }));
  TOEIC.p4.forEach((c, k) => c.q.forEach(q => { const m = mix(q.slice(1)); Q.push({ p: 4, g: 'p4-' + k, talk: c.t, s: q[0], o: m.o, a: m.a }); }));
  TOEIC.p5.forEach((x, k) => { const m = mix(x.slice(1, 5)); Q.push({ p: 5, g: 'p5-' + k, s: x[0], o: m.o, a: m.a, note: x[5] }); });
  TOEIC.p6.forEach((c, k) => c.q.forEach((q, n) => { const m = mix(q); Q.push({ p: 6, g: 'p6-' + k, doc: [c], blank: n + 1, s: '[' + (n + 1) + ']', o: m.o, a: m.a }); }));
  TOEIC.p7s.forEach((c, k) => c.q.forEach(q => { const m = mix(q.slice(1)); Q.push({ p: 7, g: 'p7s-' + k, doc: [c], s: q[0], o: m.o, a: m.a }); }));
  TOEIC.p7m.forEach((c, k) => c.q.forEach(q => { const m = mix(q.slice(1)); Q.push({ p: 7, g: 'p7m-' + k, doc: c.texts, s: q[0], o: m.o, a: m.a }); }));
  Q.forEach((q, k) => q.n = k + 1);
  TOEIC.Q = Q;
})();
