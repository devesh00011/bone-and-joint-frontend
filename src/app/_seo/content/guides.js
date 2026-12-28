// Patient guides. General education with public sources; no prices, promises or comparisons with other hospitals.
// When a doctor has checked a guide, fill in reviewedBy (the doctor's page address, e.g. 'dr-kamlesh-malviya').

const AAOS = { label: 'American Academy of Orthopaedic Surgeons: Robotic-Assisted Joint Replacement', url: 'https://orthoinfo.aaos.org/en/treatment/robotic-assisted-joint-replacement/' }

export const GUIDES = {
  'how-to-choose-an-orthopaedic-hospital': {
    title: 'How to Choose an Orthopaedic Hospital in Jodhpur or Rajasthan',
    metaTitle: 'How to Choose an Orthopaedic Hospital in Jodhpur, Rajasthan',
    metaDescription: 'A simple checklist for choosing an orthopaedic hospital in Jodhpur or Rajasthan: surgeon, emergency care, costs, infection control, aftercare and questions to ask.',
    updated: '2026-12-28',
    reviewedBy: null,
    intro: 'No single hospital is the best for every patient. The right one depends on your problem, the surgeon’s experience with it, and the care you get afterwards. Use this checklist with any hospital, including ours.',
    sections: [
      { title: 'Match the surgeon to your problem', table: {
        head: ['Your problem', 'Look for a surgeon who regularly does'],
        rows: [
          ['Knee or hip arthritis', 'Joint replacement'],
          ['Torn ligament or meniscus, shoulder injury', 'Arthroscopy (keyhole surgery)'],
          ['Slipped disc, sciatica, spine injury', 'Spine care and spine surgery'],
          ['Broken bone or road accident', 'Fracture and trauma surgery, with a 24-hour emergency'],
          ['A child’s bone or joint problem', 'Children’s orthopaedics'],
        ],
      } },
      { title: 'Check the surgeon’s registration', paras: [
        'Every doctor must be registered with a state medical council or the National Medical Commission. Ask for the registration number. You can search for it in the online Indian Medical Register.',
      ] },
      { title: 'What to check at the hospital', list: [
        'Is there an emergency team at night and on Sundays?',
        'Are X-ray, laboratory and other tests available, or will you be sent elsewhere?',
        'Is there an ICU, or a clear plan if you need one?',
        'How does the hospital prevent infection after surgery?',
        'Is there physiotherapy, and who guides you after you go home?',
        'Does your insurer or government scheme cover treatment there?',
      ] },
      { title: 'Questions to ask the surgeon', list: [
        'What is my diagnosis, and how sure are you?',
        'Can I try treatment without surgery first?',
        'How often do you do this operation?',
        'What are the risks for someone of my age and health?',
        'What will the total cost be, and what is not included?',
        'Who do I call if there is a problem at home?',
      ] },
      { title: 'Be careful with big claims', paras: [
        'Words such as “best”, “number one” or “100% success” do not tell you what will happen in your case. No surgeon can promise a result. A good doctor explains the risks as well as the benefits, and is comfortable if you want a second opinion.',
      ] },
      { title: 'About Bone & Joint Hospital, Jodhpur', paras: [
        'We are an orthopaedic hospital on Pal Road, opposite Samrat Ashok Udhyan. Our surgeons work in joint replacement, arthroscopy, spine surgery and fracture care. OPD runs Monday to Saturday, 11:00 AM to 2:00 PM, and the emergency is open 24 hours.',
      ] },
    ],
    faqs: [
      { q: 'Which is the best orthopaedic hospital in Jodhpur?', a: 'There is no single answer for every patient. Compare the surgeon’s experience with your problem, emergency care, cost, infection control and aftercare. Visit, ask questions and take a second opinion if you are unsure.' },
      { q: 'Should I travel to another city in Rajasthan for orthopaedic surgery?', a: 'Not always. Follow-up visits and physiotherapy matter a lot, so a suitable hospital close to home can be easier. Travel makes sense if the surgery you need is not available nearby.' },
      { q: 'How do I find an orthopaedic hospital near me?', a: 'Search on Google Maps, then call before you go. Check the address, OPD hours, whether the doctor is available that day, and whether the emergency is open.' },
    ],
    links: [['/doctors', 'Our orthopaedic doctors'], ['/our-hospital', 'Photos of our hospital'], ['/guides/knee-replacement-cost', 'What affects the cost of knee replacement'], ['/visiting-from-outside-jodhpur', 'Visiting from outside Jodhpur']],
    sources: [{ label: 'National Medical Commission: Indian Medical Register', url: 'https://www.nmc.org.in/information-desk/indian-medical-register/' }],
  },

  'robotic-vs-conventional-knee-replacement': {
    title: 'Robotic vs Conventional Knee Replacement: What Is the Difference?',
    metaTitle: 'Robotic vs Conventional Knee Replacement: Key Differences',
    metaDescription: 'Compare robotic-assisted and conventional knee replacement: how each is done, what studies show about alignment, function, surgery time and risks, and what to ask.',
    updated: '2026-12-27',
    reviewedBy: null,
    intro: 'Both operations replace worn knee surfaces with an implant, and a surgeon performs both. The difference is how the surgeon plans the cuts and guides the instruments. Here is what studies show so far.',
    sections: [
      { title: 'What is the same', paras: [
        'In both methods the surgeon removes damaged cartilage and a thin layer of bone, then fits metal and plastic parts. The reasons for surgery, the anaesthesia, the physiotherapy and the main risks are similar.',
      ] },
      { title: 'What is different', table: {
        head: ['', 'Conventional', 'Robotic-assisted'],
        rows: [
          ['Planning', 'X-rays and measuring guides', 'Computer plan of the knee; some systems need a CT scan'],
          ['Bone cuts', 'Guided by cutting blocks', 'Guided by a robotic tool that the surgeon controls'],
          ['Leg alignment', 'Good results in most patients', 'More often close to the planned alignment in trials'],
          ['Time in surgery', 'Usually shorter', 'About 17 minutes longer on average in a 2026 review'],
          ['Extra points', 'Available at more hospitals', 'Tracking pins are placed in the bone and may rarely cause a fracture; cost may be higher'],
        ],
      } },
      { title: 'What studies show', paras: [
        'A 2023 review of 12 randomised trials with 2,200 patients found that robotic assistance gave more accurate leg alignment. Pain and function scores were about the same as with conventional surgery.',
        'A 2026 review of nine controlled trials with 2,739 knees reached a similar result: better alignment, longer surgery and no clear difference in short-term function or complication rates.',
        'Studies have not yet shown whether better alignment makes the implant last longer. Longer follow-up is needed.',
      ] },
      { title: 'So which one should you choose?', paras: [
        'The method is only one part of the decision. Your diagnosis, the condition of your knee, your general health, the surgeon’s experience and your rehabilitation also matter.',
        'Robotic assistance may be worth discussing if you have a marked deformity or unusual knee anatomy. For many patients, conventional knee replacement is also a well-established choice.',
      ] },
      { title: 'Questions to ask your surgeon', list: [
        'Do I need a knee replacement now, or can I try other treatment first?',
        'Would a partial or a total replacement suit my knee?',
        'Why do you recommend this method for me?',
        'How often do you perform this operation?',
        'Will I need a CT scan?',
        'What is the full estimated cost of each option?',
      ] },
    ],
    faqs: [
      { q: 'Does the robot do the operation by itself?', a: 'No. The surgeon plans and controls the operation. The robotic system helps with measurement and guides the instruments.' },
      { q: 'Is recovery faster after robotic knee replacement?', a: 'Trials have not shown a clear, lasting difference in function. Recovery depends on your health, your knee before surgery and your physiotherapy.' },
      { q: 'Is robotic knee replacement safer?', a: 'Reviews of trials have not found a clear difference in complication rates. Both methods carry risks such as infection, blood clots and stiffness.' },
    ],
    links: [['/treatments/robotic-knee-replacement', 'Robotic knee replacement'], ['/treatments/knee-replacement', 'Knee replacement'], ['/guides/knee-replacement-cost', 'What affects the cost']],
    sources: [
      { label: 'Ruangsomboon et al., Acta Orthopaedica, 2023', url: 'https://doi.org/10.2340/17453674.2023.9411' },
      { label: 'Khan et al., SICOT-J, 2026', url: 'https://doi.org/10.1051/sicotj/2026095' },
      AAOS,
    ],
  },

  'knee-replacement-cost': {
    title: 'Knee Replacement Cost in India: What Affects Your Bill',
    metaTitle: 'Knee Replacement Cost in India: What Affects Your Bill',
    metaDescription: 'What a knee replacement estimate should include, why costs differ between patients and hospitals, how insurance fits in, and what to ask before you agree.',
    updated: '2026-12-27',
    reviewedBy: null,
    intro: 'There is no single price for a knee replacement. The amount depends on your knee, the implant, your health and your hospital stay. This guide helps you read an estimate and compare like with like.',
    sections: [
      { title: 'What affects the cost', list: [
        'One knee or both knees',
        'Partial, total or revision (repeat) knee replacement',
        'The type and brand of implant',
        'Conventional or robotic-assisted surgery',
        'The room category and the number of days in hospital',
        'Other conditions, such as diabetes or heart disease, that need extra tests or care',
      ] },
      { title: 'What a written estimate should show', list: [
        'Surgeon, anaesthesia and operation theatre charges',
        'The implant, with its name and price',
        'Room and nursing charges, and how many days are included',
        'Blood tests, X-rays and scans',
        'Medicines and consumables',
        'Physiotherapy in hospital and after discharge',
        'What is not included, and what happens if you need to stay longer',
      ] },
      { title: 'Knee implant prices are regulated', paras: [
        'India’s medicine price regulator, the NPPA, has set ceiling prices for knee implants since August 2017 and has extended them several times. The extension reported in November 2026 runs until January 2027, so ask the hospital about the current limit. The ceiling covers the implant, not the whole operation. Ask to see the implant name and price on your estimate and on your final bill.',
      ] },
      { title: 'Insurance and government schemes', paras: [
        'Many health policies cover joint replacement, but a waiting period, room-rent limit or co-payment may apply. Check with your insurer before you fix a date.',
        'If you plan to use a government health scheme, ask the hospital whether it is currently approved under that scheme for this operation.',
      ] },
      { title: 'Get an estimate for your knee', paras: [
        'An estimate given without an examination can change. Bring your X-rays and reports to the OPD so that the doctor can advise on the type of surgery first. Then ask for the estimate in writing.',
      ] },
    ],
    faqs: [
      { q: 'What is the cost of knee replacement at Bone & Joint Hospital, Jodhpur?', a: 'It depends on the type of surgery, the implant and your stay. Please visit the OPD or call the hospital and ask for a written estimate after your examination.' },
      { q: 'Does robotic knee replacement cost more?', a: 'It often does, because of the equipment and extra planning. Ask for both estimates if both methods suit you.' },
      { q: 'Is it cheaper to replace both knees together?', a: 'It may reduce some hospital charges, but it is not suitable for everyone. The decision should depend on your health, not only on cost.' },
    ],
    links: [['/insurance-cashless', 'Insurance and cashless guide'], ['/treatments/knee-replacement', 'Knee replacement'], ['/visiting-from-outside-jodhpur', 'Travelling to Jodhpur for treatment']],
    sources: [
      { label: 'Medical Dialogues: NPPA extends knee implant price caps, November 2026', url: 'https://medicaldialogues.in/news/industry/pharma/nppa-extends-knee-implant-price-caps-until-january-2027-183347' },
      AAOS,
    ],
  },

  'knee-pain-when-to-see-a-doctor': {
    title: 'Knee Pain: When Should You See a Doctor?',
    metaTitle: 'Knee Pain: Causes, Home Care and When to See a Doctor',
    metaDescription: 'Common causes of knee pain, simple care at home, warning signs that need urgent help, and what an orthopaedic doctor may check at your visit.',
    updated: '2026-12-27',
    reviewedBy: null,
    intro: 'Knee pain is common and often settles with simple care. Some signs need a doctor soon, and a few need urgent help. This guide explains the difference.',
    sections: [
      { title: 'Get medical help urgently if', list: [
        'you cannot put weight on the leg or cannot move the knee',
        'the knee is badly swollen or has changed shape after an injury',
        'the knee is hot and red and you have fever or shivering, which can be signs of infection',
        'the pain is very severe',
      ] },
      { title: 'See an orthopaedic doctor if', list: [
        'the pain has not improved after a few weeks',
        'the knee locks or gives way',
        'pain limits walking, stairs, work or sleep',
        'stiffness or swelling keeps coming back',
      ] },
      { title: 'Common causes', table: {
        head: ['What you notice', 'Possible cause'],
        rows: [
          ['Pain after a twist or overuse', 'Sprain or strain'],
          ['A pop during injury, then an unstable knee', 'Ligament or meniscus tear'],
          ['Stiffness and mild swelling in later life', 'Osteoarthritis'],
          ['Pain between the kneecap and shin after running or jumping', 'Tendon problem'],
          ['Sudden, very painful, hot and red knee', 'Gout or infection; needs prompt care'],
        ],
      }, paras: ['This table is only a guide. Different problems can feel alike, so please do not use it to diagnose yourself.'] },
      { title: 'Simple care at home', list: [
        'Rest the knee from activities that hurt, but avoid long bed rest',
        'Use a wrapped ice pack for up to 20 minutes every 2 to 3 hours',
        'Ask a doctor or pharmacist before taking painkillers, especially if you have kidney, stomach or heart problems',
        'Return to gentle movement as the pain settles',
      ] },
      { title: 'What happens at the OPD visit', paras: [
        'The doctor asks how the pain began, examines the knee and checks how you walk. You may need an X-ray, a blood test or an MRI, but not everyone does.',
        'Treatment often begins with medicines, exercises and physiotherapy. Surgery is considered for selected problems, or when other treatment has not helped enough.',
      ] },
    ],
    faqs: [
      { q: 'Does knee pain always mean arthritis?', a: 'No. Strains, tendon problems, ligament or meniscus injuries and gout can also cause knee pain. An examination helps find the cause.' },
      { q: 'Should I stop walking if my knee hurts?', a: 'Rest from activities that make it worse. Gentle movement is usually helpful, but get advice if you cannot bear weight or the knee is badly swollen.' },
      { q: 'Can hip problems cause knee pain?', a: 'Yes. Pain from the hip can be felt in the thigh or knee, so the doctor may examine your hip too.' },
    ],
    links: [['/treatments/arthroscopic-knee-shoulder-surgery-jodhpur', 'Arthroscopic knee and shoulder surgery'], ['/treatments/knee-replacement', 'Knee replacement'], ['/patient-information', 'What to bring to your visit']],
    sources: [{ label: 'NHS (UK): Knee pain', url: 'https://www.nhs.uk/symptoms/knee-pain/' }],
  },

  'slipped-disc-when-is-surgery-needed': {
    title: 'Slipped Disc and Sciatica: When Is Surgery Needed?',
    metaTitle: 'Slipped Disc and Sciatica: When Is Surgery Needed?',
    metaDescription: 'Most slipped discs improve without surgery. Learn the symptoms, emergency warning signs, treatment steps and when a spine surgeon may advise an operation.',
    updated: '2026-12-27',
    reviewedBy: null,
    intro: 'A slipped disc happens when the soft cushion between two spine bones bulges out and may press on a nerve. It usually improves slowly without an operation, but some symptoms need urgent care.',
    sections: [
      { title: 'Go to an emergency department now if you have back pain with', list: [
        'loss of control over urine or stool, or you cannot pass urine',
        'numbness around the bottom or genitals',
        'loss of feeling in one or both legs',
        'back pain after a serious accident',
      ] },
      { title: 'Common symptoms', list: [
        'Lower back or neck pain',
        'Pain running into the buttock and leg (sciatica) or into the arm',
        'Tingling or numbness',
        'Weakness in some muscles',
        'Difficulty bending or straightening the back',
      ], paras: ['Many people have a slipped disc on a scan but no symptoms. A scan report must be read together with your symptoms and examination.'] },
      { title: 'Treatment usually starts without surgery', list: [
        'Staying gently active and avoiding long bed rest',
        'Medicines advised by your doctor',
        'Physiotherapy and exercises',
        'A steroid injection for selected patients',
        'An MRI if symptoms do not improve or the doctor finds warning signs',
      ] },
      { title: 'When surgery may be discussed', list: [
        'Leg or arm pain that stays severe despite other treatment',
        'Muscle weakness or numbness that is getting worse',
        'The emergency signs listed at the top of this page',
      ], paras: ['The usual aim is to take pressure off the nerve. Your surgeon should explain the expected benefit, the risks, and what may happen if you choose not to have surgery.'] },
    ],
    faqs: [
      { q: 'Can a slipped disc heal without surgery?', a: 'Yes, most people improve over time without surgery. See a doctor if the pain is not settling after a few weeks.' },
      { q: 'Do I need an MRI for back pain?', a: 'Not always. A doctor may advise an MRI when symptoms continue, when there is weakness or numbness, or when surgery is being considered.' },
      { q: 'Is bed rest good for a slipped disc?', a: 'A short rest may help if the pain is very bad. Gentle activity as soon as you can manage it usually supports recovery better than long bed rest.' },
    ],
    links: [['/treatments/microscopic-spine-surgery-jodhpur', 'Microscopic spine surgery'], ['/doctors/dr-deepak-shekhawat', 'Dr. Deepak Singh Shekhawat, spine surgeon'], ['/emergency-trauma', 'Emergency information']],
    sources: [{ label: 'NHS (UK): Slipped disc', url: 'https://www.nhs.uk/conditions/slipped-disc/' }],
  },
}

