// Z1 Winterfest 2026 - English / Odia text.
// Only DISPLAY text is translated. Event names saved to the sheet always stay in English.
// NOTE: the Odia text should be read through by a native speaker before launch (any edits go in the `or` block below).
(function () {
    const D = {
        en: {
            'lang.en': 'English', 'lang.or': 'ଓଡ଼ିଆ',
            'page.title': 'Z1 Winterfest 2026 - Zero Night Edition',
            'hero.edition': 'ZERO NIGHT EDITION',
            'hero.tagline': 'Step into the magic',
            'hero.d1.b': '19 - 27 Dec', 'hero.d1.s': 'Games and competitions',
            'hero.d2.b': '27 Dec', 'hero.d2.s': "Residents' Fashion Show and cultural programs",
            'hero.d3.b': '31 Dec', 'hero.d3.s': 'Winterfest Carnival',
            'hero.cta': 'Register now',
            'info.fee.big': 'Rs 100 per flat', 'info.fee.txt': 'Pay just once for your whole family.',
            'info.walk.big': 'Just walk in!',
            'info.walk.txt': 'You can join almost any event without registering. Only <b class="req">Master Chef</b> and <b class="req">Ramp Walk</b> need registration. Registering early helps us plan, and you can also register at the venue.',

            'sched.h': 'What is happening, and when',
            'sched.sub': 'Tap any event to see the details.',
            'sched.morning': 'Morning', 'sched.evening': 'Evening', 'sched.allday': 'All day',
            'legend.lawn': 'Central Lawn', 'legend.prana': 'Club Prana', 'legend.reg': 'Register first',
            'legend.note': 'Both places are inside our campus.',
            'venue.lawn': 'Central Lawn', 'venue.prana': 'Club Prana',
            'sheet.when': 'When', 'sheet.where': 'Where', 'sheet.who': 'Who can join', 'sheet.reg': 'Do I need to register?',
            'ans.must': 'Yes - please register first.',
            'ans.walk': 'No - just walk in. (Registering early helps us plan.)',
            'ans.none': 'No - everyone is welcome. Just come!',
            'sheet.cta': 'Register now', 'sheet.close': 'Close',
            'age.all': 'Everyone', 'age.from': 'Age {n} and above', 'age.range': 'Ages {a} to {b}',
            'age.tug': 'Under 18, 18 to 35, 36 to 55, and 56 and above',
            'team': 'Teams of {n}. We will make the teams at the venue.',
            'split': 'Boys/Men and Girls/Women play separately',
            'time.to': '{a} to {b}',
            'dow.Sat': 'Saturday', 'dow.Sun': 'Sunday', 'dow.Fri': 'Friday', 'dow.Thu': 'Thursday',
            'dows.Sat': 'SAT', 'dows.Sun': 'SUN', 'dows.Fri': 'FRI', 'dows.Thu': 'THU', 'month': 'December', 'months': 'DEC',

            'reg.h': 'Register',
            'step.flat': 'Your flat', 'step.people': 'Family', 'step.pay': 'Pay',
            's1.h': 'About your flat',
            's1.tower': 'Tower', 's1.towerph': 'Choose your tower', 's1.flat': 'Flat number', 's1.flatph': 'Example: 1204',
            's1.email': 'Email', 's1.phone': 'Mobile number', 's1.phoneph': '10-digit number', 's1.next': 'Next',
            's2.h': 'Who is joining?',
            's2.help': 'Add your family members one by one. We show only the events each person can join.',
            'person.add': 'Add a person', 'person.addAnother': 'Add another family member', 'person.edit': 'Edit person',
            'person.name': 'Name', 'person.nameph': 'Full name', 'person.gender': 'Gender',
            'g.Male': 'Male', 'g.Female': 'Female', 'g.Other': 'Other', 'person.age': 'Age (in years)', 'person.ageph': 'Example: 9',
            'events.h': 'Pick events (you can skip this)',
            'events.help': 'Tap to pick. Master Chef and Ramp Walk are the only ones where you must register.',
            'events.noage': 'Events start from age 3.', 'events.none': 'No events for this age.',
            'btn.save': 'Save this person', 'btn.clear': 'Clear', 'btn.cancelEdit': 'Cancel',
            'btn.back': 'Back', 'btn.nextPay': 'Next: Pay', 'btn.edit': 'Edit', 'btn.remove': 'Remove',
            'person.noevents': 'No events picked - can still walk in', 'person.years': '{n} years',
            'badge.req': 'Must register', 'badge.team': 'Team of {n}',
            'playin': 'Play in:', 'opt.boys': 'Boys/Men', 'opt.girls': 'Girls/Women',
            'confirm.remove': 'Remove {name}?',
            's3.h': 'Check and pay',
            'sum.flat': 'Flat', 'sum.contact': 'Contact',
            'pay.new': 'Pay Rs 100 now', 'pay.new.s': 'First time registering from this flat',
            'pay.prev': 'My flat has already paid', 'pay.prev.s': 'I am adding more people. I will upload my earlier payment screenshot.',
            'pay.amount': 'Amount to pay',
            'pay.qr': 'Scan the QR code with any UPI app (GPay, PhonePe, Paytm) or pay to this UPI ID:',
            'pay.upload': 'Upload a screenshot of your payment', 'pay.upload.prev': 'Upload your earlier payment screenshot',
            'btn.submit': 'Submit',
            'done.h': 'You are registered!', 'done.msg': '{n} registered from {tower}, flat {flat}.',
            'done.partial': '{ok} of {n} were saved. Please talk to a volunteer before trying again, so that nobody is registered twice.',
            'done.see': 'See you at Winterfest!', 'btn.again': 'Register another flat',
            'loading': 'Submitting, please wait...',
            'foot': 'Z1 Winterfest 2026 - Zero Night Edition',
            'err.tower': 'Please choose your tower.',
            'err.flat': 'Please type your flat number using numbers only, for example 1204.',
            'err.email': 'Please type a valid email address.',
            'err.phone': 'Please type a valid mobile number (10 digits).',
            'err.name': "Please type the person's name.",
            'err.gender': 'Please choose Male, Female or Other.',
            'err.age': 'Please type the age (3 or more). Events start from age 3.',
            'err.split': 'Please choose Boys/Men or Girls/Women for {name}.',
            'err.dup': '{name} ({age}) is already added.',
            'err.inprogress': 'You have started adding a person. Please tap "Save this person" first (or "Clear").',
            'err.nopeople': 'Please add at least one person.',
            'err.proof': 'Please upload a screenshot of your payment.',
            'err.proofimg': 'Please upload a picture (a screenshot or a photo).',
            'err.submit': 'Something went wrong. Please check your internet and try again.',
            'err.server': 'Registration could not be completed ({e}). Please try again.',

            'note.walkathon': 'Not a competition. We start the festival together with a walk and lamp lighting. Everyone is welcome!',
            'note.xmas': 'A fun activity for everyone. Just come and join in!',
            'note.sing1': 'This is the first round. Register once for Singing - the final is on 26 Dec.',
            'note.dance1': 'This is the first round. Register once for Dance - the final is on 27 Dec.',
            'note.ramp': "Part of the Residents' Fashion Show. You must register first.",
            'note.prizes': 'Prizes for all the winners. Everyone is welcome!',
            'note.finale': 'A big celebration for everyone, with the Winterfest Carnival - Zero Night Edition!',

            'ev.walkathon': 'Walkathon & Lamp Lighting', 'ev.lemon': 'Lemon & Spoon', 'ev.balloon': 'Balloon Waddle Race',
            'ev.tug': 'Tug of War', 'ev.pickup': 'Object Pickup', 'ev.cycling': 'Slow Cycling', 'ev.treasure': 'Treasure Hunt',
            'ev.sing1': 'Singing - first round', 'ev.dance1': 'Dance - first round', 'ev.xmas': 'Xmas Tree Decor',
            'ev.drawing': 'Drawing', 'ev.snakes': 'Snakes & Ladders', 'ev.musical': 'Musical Chairs', 'ev.tambola': 'Tambola',
            'ev.sack': 'Sack Race', 'ev.sprint': "Kids' Sprint", 'ev.jump': 'Jump In & Out', 'ev.sing2': 'Singing - final',
            'ev.masterchef': 'Master Chef', 'ev.dancefancy': 'Dance final & Fancy Dress', 'ev.ramp': 'Ramp Walk (Fashion Show)',
            'ev.prizes': 'Prize Giving', 'ev.finale': 'Grand Finale & Carnival',

            'cn.Lemon & Spoon Race': 'Lemon & Spoon Race', 'cn.Musical Chairs': 'Musical Chairs', "cn.Kids' Sprint": "Kids' Sprint",
            'cn.Jump In & Out': 'Jump In & Out', 'cn.Balloon Waddle Race': 'Balloon Waddle Race', 'cn.Object Pickup': 'Object Pickup',
            'cn.Snakes & Ladders': 'Snakes & Ladders', 'cn.Sack Race': 'Sack Race', 'cn.Slow Cycling': 'Slow Cycling', 'cn.Tambola': 'Tambola',
            'cn.Treasure Hunt (Teams of 4)': 'Treasure Hunt', 'cn.Tug of War (Teams of 6)': 'Tug of War',
            'cn.Dance-Bollywood': 'Dance (Bollywood)', 'cn.Dance-Classical': 'Dance (Classical)',
            'cn.Singing-Bollywood': 'Singing (Bollywood)', 'cn.Singing-Classical': 'Singing (Classical)',
            'cn.Drawing': 'Drawing', 'cn.Fancy Dress': 'Fancy Dress',
            'cn.Master Chef (Cooking without fire)': 'Master Chef (cooking without fire)', 'cn.Master Chef': 'Master Chef', 'cn.Ramp Walk': 'Ramp Walk',
            'cat.Games': 'Games', 'cat.Cultural': 'Singing, Dance, Art and more',
        },

        or: {
            'lang.en': 'English', 'lang.or': 'ଓଡ଼ିଆ',
            'page.title': 'Z1 ୱିଣ୍ଟରଫେଷ୍ଟ 2026 - ଜିରୋ ନାଇଟ୍ ଏଡିସନ୍',
            'hero.edition': 'ଜିରୋ ନାଇଟ୍ ଏଡିସନ୍',
            'hero.tagline': 'ଯାଦୁର ଦୁନିଆରେ ପାଦ ରଖନ୍ତୁ',
            'hero.d1.b': 'ଡିସେମ୍ବର 19 - 27', 'hero.d1.s': 'ଖେଳ ଓ ପ୍ରତିଯୋଗିତା',
            'hero.d2.b': 'ଡିସେମ୍ବର 27', 'hero.d2.s': 'ବାସିନ୍ଦାଙ୍କ ଫ୍ୟାସନ୍ ଶୋ ଓ ସାଂସ୍କୃତିକ କାର୍ଯ୍ୟକ୍ରମ',
            'hero.d3.b': 'ଡିସେମ୍ବର 31', 'hero.d3.s': 'ୱିଣ୍ଟରଫେଷ୍ଟ କାର୍ନିଭାଲ୍',
            'hero.cta': 'ଏବେ ନାମ ଲେଖାନ୍ତୁ',
            'info.fee.big': 'ଫ୍ଲାଟ ପିଛା ₹100', 'info.fee.txt': 'ପୂରା ପରିବାର ପାଇଁ କେବଳ ଥରେ ଦିଅନ୍ତୁ।',
            'info.walk.big': 'ସିଧା ଆସନ୍ତୁ!',
            'info.walk.txt': 'ପ୍ରାୟ ସବୁ ଖେଳରେ ନାମ ନ ଲେଖାଇ ମଧ୍ୟ ଯୋଗ ଦେଇ ପାରିବେ। କେବଳ <b class="req">ମାଷ୍ଟର ସେଫ୍</b> ଓ <b class="req">ର୍ୟାମ୍ପ ୱାକ୍</b> ପାଇଁ ନାମ ଲେଖାଇବା ଜରୁରୀ। ଆଗରୁ ନାମ ଲେଖାଇଲେ ଆମକୁ ବ୍ୟବସ୍ଥା କରିବାରେ ସୁବିଧା ହୁଏ, ଆଉ ସ୍ଥାନରେ ମଧ୍ୟ ନାମ ଲେଖାଇ ପାରିବେ।',

            'sched.h': 'କେବେ କ\'ଣ ହେବ',
            'sched.sub': 'ଅଧିକ ଜାଣିବାକୁ ଯେକୌଣସି ଖେଳ ଉପରେ ଟିପନ୍ତୁ।',
            'sched.morning': 'ସକାଳ', 'sched.evening': 'ସନ୍ଧ୍ୟା', 'sched.allday': 'ପୂରା ଦିନ',
            'legend.lawn': 'ସେଣ୍ଟ୍ରାଲ୍ ଲନ୍', 'legend.prana': 'କ୍ଲବ୍ ପ୍ରାଣ', 'legend.reg': 'ଆଗରୁ ନାମ ଲେଖାନ୍ତୁ',
            'legend.note': 'ଦୁଇଟିଯାକ ସ୍ଥାନ ଆମ କ୍ୟାମ୍ପସ୍ ଭିତରେ।',
            'venue.lawn': 'ସେଣ୍ଟ୍ରାଲ୍ ଲନ୍', 'venue.prana': 'କ୍ଲବ୍ ପ୍ରାଣ',
            'sheet.when': 'କେବେ', 'sheet.where': 'କେଉଁଠି', 'sheet.who': 'କିଏ ଯୋଗ ଦେଇ ପାରିବ', 'sheet.reg': 'ନାମ ଲେଖାଇବା ଜରୁରୀ କି?',
            'ans.must': 'ହଁ - ଦୟାକରି ଆଗରୁ ନାମ ଲେଖାନ୍ତୁ।',
            'ans.walk': 'ନା - ସିଧା ଆସନ୍ତୁ। (ଆଗରୁ ନାମ ଲେଖାଇଲେ ଆମକୁ ସୁବିଧା ହୁଏ।)',
            'ans.none': 'ନା - ସମସ୍ତଙ୍କୁ ସ୍ୱାଗତ। କେବଳ ଆସନ୍ତୁ!',
            'sheet.cta': 'ନାମ ଲେଖାନ୍ତୁ', 'sheet.close': 'ବନ୍ଦ କରନ୍ତୁ',
            'age.all': 'ସମସ୍ତେ', 'age.from': '{n} ବର୍ଷ ଓ ତା\'ଠାରୁ ଅଧିକ ବୟସ', 'age.range': '{a} ରୁ {b} ବର୍ଷ ବୟସ',
            'age.tug': '18 ବର୍ଷରୁ କମ୍, 18 ରୁ 35, 36 ରୁ 55, ଓ 56 ଓ ଅଧିକ',
            'team': '{n} ଜଣିଆ ଦଳ। ଦଳ ସ୍ଥାନରେ ହିଁ ଗଠନ ହେବ।',
            'split': 'ପୁଅ/ପୁରୁଷ ଓ ଝିଅ/ମହିଳା ଅଲଗା ଅଲଗା ଖେଳିବେ',
            'time.to': '{a} ରୁ {b}',
            'dow.Sat': 'ଶନିବାର', 'dow.Sun': 'ରବିବାର', 'dow.Fri': 'ଶୁକ୍ରବାର', 'dow.Thu': 'ଗୁରୁବାର',
            'dows.Sat': 'ଶନି', 'dows.Sun': 'ରବି', 'dows.Fri': 'ଶୁକ୍ର', 'dows.Thu': 'ଗୁରୁ', 'month': 'ଡିସେମ୍ବର', 'months': 'ଡିସେ',

            'reg.h': 'ନାମ ଲେଖାନ୍ତୁ',
            'step.flat': 'ଆପଣଙ୍କ ଫ୍ଲାଟ', 'step.people': 'ପରିବାର', 'step.pay': 'ପେମେଣ୍ଟ',
            's1.h': 'ଆପଣଙ୍କ ଫ୍ଲାଟ ବିଷୟରେ',
            's1.tower': 'ଟାୱାର', 's1.towerph': 'ଟାୱାର ବାଛନ୍ତୁ', 's1.flat': 'ଫ୍ଲାଟ ନମ୍ବର', 's1.flatph': 'ଯେପରି: 1204',
            's1.email': 'ଇମେଲ୍', 's1.phone': 'ମୋବାଇଲ୍ ନମ୍ବର', 's1.phoneph': '10 ଅଙ୍କର ନମ୍ବର', 's1.next': 'ପରବର୍ତ୍ତୀ',
            's2.h': 'କିଏ କିଏ ଯୋଗ ଦେଉଛନ୍ତି?',
            's2.help': 'ଆପଣଙ୍କ ପରିବାରର ସଦସ୍ୟମାନଙ୍କୁ ଜଣେ ଜଣେ କରି ଯୋଗ କରନ୍ତୁ। ପ୍ରତ୍ୟେକ ଜଣ ଯେଉଁ ଖେଳରେ ଯୋଗ ଦେଇ ପାରିବେ, କେବଳ ସେଇଗୁଡ଼ିକ ଦେଖାଯିବ।',
            'person.add': 'ଜଣେ ସଦସ୍ୟ ଯୋଗ କରନ୍ତୁ', 'person.addAnother': 'ଆଉ ଜଣେ ସଦସ୍ୟ ଯୋଗ କରନ୍ତୁ', 'person.edit': 'ସଦସ୍ୟ ବଦଳାନ୍ତୁ',
            'person.name': 'ନାମ', 'person.nameph': 'ପୂରା ନାମ', 'person.gender': 'ଲିଙ୍ଗ',
            'g.Male': 'ପୁରୁଷ', 'g.Female': 'ମହିଳା', 'g.Other': 'ଅନ୍ୟ', 'person.age': 'ବୟସ (ବର୍ଷରେ)', 'person.ageph': 'ଯେପରି: 9',
            'events.h': 'ଖେଳ ବାଛନ୍ତୁ (ନ ବାଛିଲେ ମଧ୍ୟ ଚଳିବ)',
            'events.help': 'ବାଛିବାକୁ ଟିପନ୍ତୁ। କେବଳ ମାଷ୍ଟର ସେଫ୍ ଓ ର୍ୟାମ୍ପ ୱାକ୍ ପାଇଁ ନାମ ଲେଖାଇବା ଜରୁରୀ।',
            'events.noage': 'ଖେଳ 3 ବର୍ଷରୁ ଆରମ୍ଭ।', 'events.none': 'ଏହି ବୟସ ପାଇଁ କୌଣସି ଖେଳ ନାହିଁ।',
            'btn.save': 'ଏହି ସଦସ୍ୟଙ୍କୁ ସେଭ୍ କରନ୍ତୁ', 'btn.clear': 'ସଫା କରନ୍ତୁ', 'btn.cancelEdit': 'ବାତିଲ୍',
            'btn.back': 'ପଛକୁ', 'btn.nextPay': 'ପରବର୍ତ୍ତୀ: ପେମେଣ୍ଟ', 'btn.edit': 'ବଦଳାନ୍ତୁ', 'btn.remove': 'ହଟାନ୍ତୁ',
            'person.noevents': 'କୌଣସି ଖେଳ ବାଛିନାହାନ୍ତି - ସିଧା ଆସି ମଧ୍ୟ ଯୋଗ ଦେଇ ପାରିବେ', 'person.years': '{n} ବର୍ଷ',
            'badge.req': 'ନାମ ଲେଖାଇବା ଜରୁରୀ', 'badge.team': '{n} ଜଣିଆ ଦଳ',
            'playin': 'କେଉଁଥିରେ ଖେଳିବେ:', 'opt.boys': 'ପୁଅ/ପୁରୁଷ', 'opt.girls': 'ଝିଅ/ମହିଳା',
            'confirm.remove': '{name} ଙ୍କୁ ହଟାଇବେ?',
            's3.h': 'ଯାଞ୍ଚ କରନ୍ତୁ ଓ ପେମେଣ୍ଟ କରନ୍ତୁ',
            'sum.flat': 'ଫ୍ଲାଟ', 'sum.contact': 'ଯୋଗାଯୋଗ',
            'pay.new': 'ଏବେ ₹100 ଦିଅନ୍ତୁ', 'pay.new.s': 'ଏହି ଫ୍ଲାଟରୁ ପ୍ରଥମ ଥର ନାମ ଲେଖାଉଛନ୍ତି',
            'pay.prev': 'ମୋ ଫ୍ଲାଟ ପୂର୍ବରୁ ପେମେଣ୍ଟ କରିସାରିଛି', 'pay.prev.s': 'ମୁଁ ଆଉ କିଛି ସଦସ୍ୟ ଯୋଗ କରୁଛି। ମୁଁ ପୂର୍ବ ପେମେଣ୍ଟର ସ୍କ୍ରିନସଟ୍ ଅପଲୋଡ୍ କରିବି।',
            'pay.amount': 'ଦେବାକୁ ଥିବା ଟଙ୍କା',
            'pay.qr': 'ଯେକୌଣସି UPI ଆପ୍ (GPay, PhonePe, Paytm) ରେ QR କୋଡ୍ ସ୍କାନ୍ କରନ୍ତୁ, କିମ୍ବା ଏହି UPI ID ରେ ଦିଅନ୍ତୁ:',
            'pay.upload': 'ଆପଣଙ୍କ ପେମେଣ୍ଟର ସ୍କ୍ରିନସଟ୍ ଅପଲୋଡ୍ କରନ୍ତୁ', 'pay.upload.prev': 'ଆପଣଙ୍କ ପୂର୍ବ ପେମେଣ୍ଟର ସ୍କ୍ରିନସଟ୍ ଅପଲୋଡ୍ କରନ୍ତୁ',
            'btn.submit': 'ଦାଖଲ କରନ୍ତୁ',
            'done.h': 'ଆପଣଙ୍କ ନାମ ଲେଖା ହୋଇଗଲା!', 'done.msg': '{tower}, ଫ୍ଲାଟ {flat} ରୁ {n} ଜଣଙ୍କ ନାମ ଲେଖା ହେଲା।',
            'done.partial': '{n} ଜଣ ମଧ୍ୟରୁ {ok} ଜଣଙ୍କ ନାମ ସେଭ୍ ହେଲା। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରିବା ପୂର୍ବରୁ ଜଣେ ସ୍ୱେଚ୍ଛାସେବୀଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ, ଯେପରି କାହାରି ନାମ ଦୁଇଥର ନ ଲେଖାଯାଏ।',
            'done.see': 'ୱିଣ୍ଟରଫେଷ୍ଟରେ ଦେଖା ହେବ!', 'btn.again': 'ଆଉ ଏକ ଫ୍ଲାଟର ନାମ ଲେଖାନ୍ତୁ',
            'loading': 'ଦାଖଲ ହେଉଛି, ଦୟାକରି ଅପେକ୍ଷା କରନ୍ତୁ...',
            'foot': 'Z1 ୱିଣ୍ଟରଫେଷ୍ଟ 2026 - ଜିରୋ ନାଇଟ୍ ଏଡିସନ୍',
            'err.tower': 'ଦୟାକରି ଆପଣଙ୍କ ଟାୱାର ବାଛନ୍ତୁ।',
            'err.flat': 'ଦୟାକରି ଫ୍ଲାଟ ନମ୍ବର କେବଳ ଅଙ୍କରେ ଲେଖନ୍ତୁ, ଯେପରି 1204।',
            'err.email': 'ଦୟାକରି ଠିକ୍ ଇମେଲ୍ ଠିକଣା ଲେଖନ୍ତୁ।',
            'err.phone': 'ଦୟାକରି ଠିକ୍ ମୋବାଇଲ୍ ନମ୍ବର (10 ଅଙ୍କ) ଲେଖନ୍ତୁ।',
            'err.name': 'ଦୟାକରି ସଦସ୍ୟଙ୍କ ନାମ ଲେଖନ୍ତୁ।',
            'err.gender': 'ଦୟାକରି ପୁରୁଷ, ମହିଳା କିମ୍ବା ଅନ୍ୟ ବାଛନ୍ତୁ।',
            'err.age': 'ଦୟାକରି ବୟସ ଲେଖନ୍ତୁ (3 କିମ୍ବା ଅଧିକ)। ଖେଳ 3 ବର୍ଷରୁ ଆରମ୍ଭ।',
            'err.split': '{name} ପାଇଁ ପୁଅ/ପୁରୁଷ କିମ୍ବା ଝିଅ/ମହିଳା ବାଛନ୍ତୁ।',
            'err.dup': '{name} ({age}) ପୂର୍ବରୁ ଯୋଗ ହୋଇସାରିଛି।',
            'err.inprogress': 'ଆପଣ ଜଣେ ସଦସ୍ୟଙ୍କୁ ଯୋଗ କରିବା ଆରମ୍ଭ କରିଛନ୍ତି। ଦୟାକରି ପ୍ରଥମେ "ଏହି ସଦସ୍ୟଙ୍କୁ ସେଭ୍ କରନ୍ତୁ" (କିମ୍ବା "ସଫା କରନ୍ତୁ") ଟିପନ୍ତୁ।',
            'err.nopeople': 'ଦୟାକରି ଅତି କମରେ ଜଣେ ସଦସ୍ୟଙ୍କୁ ଯୋଗ କରନ୍ତୁ।',
            'err.proof': 'ଦୟାକରି ଆପଣଙ୍କ ପେମେଣ୍ଟର ସ୍କ୍ରିନସଟ୍ ଅପଲୋଡ୍ କରନ୍ତୁ।',
            'err.proofimg': 'ଦୟାକରି ଏକ ଫଟୋ (ସ୍କ୍ରିନସଟ୍ କିମ୍ବା ଛବି) ଅପଲୋଡ୍ କରନ୍ତୁ।',
            'err.submit': 'କିଛି ଭୁଲ୍ ହୋଇଗଲା। ଦୟାକରି ଇଣ୍ଟରନେଟ୍ ଯାଞ୍ଚ କରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।',
            'err.server': 'ନାମ ଲେଖା ସମ୍ପୂର୍ଣ୍ଣ ହେଲା ନାହିଁ ({e})। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।',

            'note.walkathon': 'ଏହା ପ୍ରତିଯୋଗିତା ନୁହେଁ। ଆମେ ଏକାଠି ଚାଲି ଓ ଦୀପ ଜଳାଇ ଉତ୍ସବ ଆରମ୍ଭ କରିବା। ସମସ୍ତେ ଆସନ୍ତୁ!',
            'note.xmas': 'ସମସ୍ତଙ୍କ ପାଇଁ ମଜାଦାର କାମ। କେବଳ ଆସି ଯୋଗ ଦିଅନ୍ତୁ!',
            'note.sing1': 'ଏହା ପ୍ରଥମ ପର୍ଯ୍ୟାୟ। ଗୀତ ପାଇଁ ଥରେ ନାମ ଲେଖାନ୍ତୁ - ଫାଇନାଲ୍ ଡିସେମ୍ବର 26 ରେ।',
            'note.dance1': 'ଏହା ପ୍ରଥମ ପର୍ଯ୍ୟାୟ। ନୃତ୍ୟ ପାଇଁ ଥରେ ନାମ ଲେଖାନ୍ତୁ - ଫାଇନାଲ୍ ଡିସେମ୍ବର 27 ରେ।',
            'note.ramp': 'ବାସିନ୍ଦାଙ୍କ ଫ୍ୟାସନ୍ ଶୋ\'ର ଅଂଶ। ଆଗରୁ ନାମ ଲେଖାଇବା ଜରୁରୀ।',
            'note.prizes': 'ସମସ୍ତ ବିଜେତାଙ୍କ ପାଇଁ ପୁରସ୍କାର। ସମସ୍ତେ ଆସନ୍ତୁ!',
            'note.finale': 'ୱିଣ୍ଟରଫେଷ୍ଟ କାର୍ନିଭାଲ୍ ସହ ସମସ୍ତଙ୍କ ପାଇଁ ଏକ ବଡ଼ ଉତ୍ସବ - ଜିରୋ ନାଇଟ୍ ଏଡିସନ୍!',

            'ev.walkathon': 'ୱାକାଥନ୍ ଓ ଦୀପ ଜଳାଇବା', 'ev.lemon': 'ଲେମ୍ବୁ ଚାମଚ ଦୌଡ଼', 'ev.balloon': 'ବେଲୁନ୍ ଦୌଡ଼',
            'ev.tug': 'ରସା ଟଣା', 'ev.pickup': 'ଜିନିଷ ଉଠାଅ', 'ev.cycling': 'ଧୀରେ ସାଇକେଲ୍', 'ev.treasure': 'ଗୁପ୍ତଧନ ସନ୍ଧାନ',
            'ev.sing1': 'ଗୀତ - ପ୍ରଥମ ପର୍ଯ୍ୟାୟ', 'ev.dance1': 'ନୃତ୍ୟ - ପ୍ରଥମ ପର୍ଯ୍ୟାୟ', 'ev.xmas': 'କ୍ରିସମାସ ଗଛ ସଜାଇବା',
            'ev.drawing': 'ଚିତ୍ରାଙ୍କନ', 'ev.snakes': 'ସାପ ସିଢ଼ି', 'ev.musical': 'ମ୍ୟୁଜିକାଲ୍ ଚେୟାର', 'ev.tambola': 'ତମ୍ବୋଲା',
            'ev.sack': 'ବସ୍ତା ଦୌଡ଼', 'ev.sprint': 'ପିଲାଙ୍କ ଦୌଡ଼', 'ev.jump': 'ଭିତର-ବାହାର ଡେଇଁବା', 'ev.sing2': 'ଗୀତ - ଫାଇନାଲ୍',
            'ev.masterchef': 'ମାଷ୍ଟର ସେଫ୍', 'ev.dancefancy': 'ନୃତ୍ୟ ଫାଇନାଲ୍ ଓ ଫ୍ୟାନ୍ସି ଡ୍ରେସ୍', 'ev.ramp': 'ର୍ୟାମ୍ପ ୱାକ୍ (ଫ୍ୟାସନ୍ ଶୋ)',
            'ev.prizes': 'ପୁରସ୍କାର ବିତରଣ', 'ev.finale': 'ମହା ଫିନାଲେ ଓ କାର୍ନିଭାଲ୍',

            'cn.Lemon & Spoon Race': 'ଲେମ୍ବୁ ଚାମଚ ଦୌଡ଼', 'cn.Musical Chairs': 'ମ୍ୟୁଜିକାଲ୍ ଚେୟାର', "cn.Kids' Sprint": 'ପିଲାଙ୍କ ଦୌଡ଼',
            'cn.Jump In & Out': 'ଭିତର-ବାହାର ଡେଇଁବା', 'cn.Balloon Waddle Race': 'ବେଲୁନ୍ ଦୌଡ଼', 'cn.Object Pickup': 'ଜିନିଷ ଉଠାଅ',
            'cn.Snakes & Ladders': 'ସାପ ସିଢ଼ି', 'cn.Sack Race': 'ବସ୍ତା ଦୌଡ଼', 'cn.Slow Cycling': 'ଧୀରେ ସାଇକେଲ୍ ଚଳାଇବା', 'cn.Tambola': 'ତମ୍ବୋଲା',
            'cn.Treasure Hunt (Teams of 4)': 'ଗୁପ୍ତଧନ ସନ୍ଧାନ', 'cn.Tug of War (Teams of 6)': 'ରସା ଟଣା',
            'cn.Dance-Bollywood': 'ନୃତ୍ୟ (ବଲିଉଡ୍)', 'cn.Dance-Classical': 'ନୃତ୍ୟ (ଶାସ୍ତ୍ରୀୟ)',
            'cn.Singing-Bollywood': 'ଗୀତ (ବଲିଉଡ୍)', 'cn.Singing-Classical': 'ଗୀତ (ଶାସ୍ତ୍ରୀୟ)',
            'cn.Drawing': 'ଚିତ୍ରାଙ୍କନ', 'cn.Fancy Dress': 'ଫ୍ୟାନ୍ସି ଡ୍ରେସ୍',
            'cn.Master Chef (Cooking without fire)': 'ମାଷ୍ଟର ସେଫ୍ (ନିଆଁ ବିନା ରାନ୍ଧିବା)', 'cn.Master Chef': 'ମାଷ୍ଟର ସେଫ୍', 'cn.Ramp Walk': 'ର୍ୟାମ୍ପ ୱାକ୍',
            'cat.Games': 'ଖେଳ', 'cat.Cultural': 'ଗୀତ, ନୃତ୍ୟ, ଚିତ୍ର ଓ ଆହୁରି',
        },
    };

    // Odia is built but switched OFF for 2026 (the toggle is hidden and the site always opens in English).
    // To bring it back next year: set ODIA_ENABLED = true (after a native speaker has reviewed the `or` text above).
    const ODIA_ENABLED = false;
    let lang = 'en';
    if (ODIA_ENABLED) { try { lang = localStorage.getItem('z1lang') === 'or' ? 'or' : 'en'; } catch (e) { /* storage not available */ } }
    const listeners = [];

    function t(key, vars) {
        let s = D[lang][key];
        if (s === undefined) s = D.en[key];
        if (s === undefined) s = key;
        if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
        return s;
    }

    function applyStatic() {
        document.documentElement.lang = lang === 'or' ? 'or' : 'en';
        document.title = t('page.title');
        document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
        document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
        document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
        document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    }

    window.I18N = {
        dictionaries: D,
        enabled: ODIA_ENABLED,
        get lang() { return lang; },
        t: t,
        setLang(l) {
            lang = l === 'or' ? 'or' : 'en';
            try { localStorage.setItem('z1lang', lang); } catch (e) { /* ignore */ }
            applyStatic();
            listeners.forEach(f => f());
        },
        onChange(f) { listeners.push(f); },
        applyStatic: applyStatic,
    };
})();
