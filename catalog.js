const courses = [
 {id:'first', area:'Creative Writing',title:'First Stories',age:'Ages 5–7',format:'Six 30-minute classes with a grown-up',
 intro:'For children who tell long stories at breakfast and are still learning to put letters on a page. Bring two sheets of paper, something to draw with, and a grown-up who can take dictation. Children can participate by speaking, drawing, or writing.',
 plan:['Draw someone small enough to fit in your pocket. Give them a name and a place to sleep.','Draw the first thing your character sees when they wake up. Tell a grown-up what should go under the picture.','Give your character a plan. Fold two sheets of paper in half, nest them together, and draw the first scene inside.','Put something in the way. Take turns making the sound it makes when your character gets close.','Try two endings out loud. Pick one to illustrate, then read the whole story together.','Make a cover, add your name, and give your book a title. Share a favorite page if you like.'],
 exercise:'A fox is packing for the moon. Draw three things in its suitcase. Now take one out. When the fox lands, what does it wish it had brought? A grown-up can write down the answer and read it back exactly as the child told it.'},
 {id:'short',area:'Creative Writing',title:'The Story Workshop',age:'Ages 8–11',format:'Four 45-minute classes',
 intro:'Write a short story in four scenes. Each week, bring one page to read aloud and a question for another writer.',
 plan:['Make a map of a place your character knows by heart.','Write a scene in which something on the map goes missing.','Let two characters disagree about what happened.','Read the story aloud, revise one confusing moment, and choose a title.'],
 exercise:'Draw a map of your kitchen from the point of view of a mouse. Where would it hide if someone suddenly turned the light on?'},
 {id:'fiction',area:'Creative Writing',title:'Fiction & Poetry Studio',age:'Ages 12–18',format:'Six 60-minute workshops',
 intro:'Bring a poem or a scene you keep returning to. Over six workshops, develop a small portfolio and write a letter about one revision worth keeping.',
 plan:['Read opening lines and try three beginnings.','Describe a room from two different points of view.','Experiment with the length of a line or sentence.','Read a draft to the group and listen to readers describe what they noticed.','Revise the point where readers lost the thread.','Choose a sequence for your portfolio and write your revision letter.'],
 exercise:'Write a conversation in which both people are listening for the front door. Try it again without mentioning the door.'},
 {id:'close',area:'Academic Writing',title:'Reading Closely',age:'Ages 11–14',format:'Four 50-minute classes',
 intro:'Learn to turn an observation about a text into an argument. Each student leaves with a revised short essay and notes on how to approach the next one.',
 plan:['Annotate a paragraph and compare what caught each reader’s eye.','Build a question around a word that appears twice.','Test a claim against a second passage.','Revise the essay and explain the strongest piece of evidence aloud.'],
 exercise:'Find a place where a narrator calls someone kind. Underline the next thing that person does. Does the action support the description?'},
 {id:'argument',area:'Academic Writing',title:'The Literary Essay',age:'Ages 14–18',format:'Six 60-minute seminars',
 intro:'Develop an original interpretation of a work of literature. Bring a short text you know well and a question you have yet to settle.',
 plan:['Locate a contradiction in your text.','Write two possible answers to the same question.','Choose the quotations that make the strongest case.','Draft an argument and consider an objection.','Read a peer’s draft and trace the order of its claims.','Revise your essay and defend your interpretation in conversation.'],
 exercise:'Choose the quotation that gives your argument the most trouble. Write a paragraph about why a careful reader might disagree with you.'},
 {id:'personal',area:'College Essays',title:'The Personal Statement',age:'Grades 11–12',format:'Four private 50-minute sessions',
 intro:'Work individually with a reader to choose a subject and develop an application essay. Your instructor asks questions and offers editorial comments. You write every draft.',
 plan:['Talk through three possible subjects and the details you remember.','Try two openings and decide where the essay should begin.','Read your draft aloud and notice where your speaking voice changes.','Revisit the prompt and word limit, then make a final editing plan.'],
 exercise:'Name a task you can do without looking. Explain it to someone who has never tried it. Which part did you forget to mention the first time?'},
 {id:'supplements',area:'College Essays',title:'The Short Supplement',age:'Grades 11–12',format:'Three private 50-minute sessions',
 intro:'Work from your own list of application prompts. Practice making a precise, personal point in very little space while keeping every response in your own words.',
 plan:['Group your prompts and identify what each one actually asks.','Draft a response and check each detail for relevance.','Read the essays together, cut repetitions, and check word counts.'],
 exercise:'Choose an idea you talked about after class ended. In 100 words, explain the question you were still trying to answer on the way home.'}
];
const prices={first:165,short:195,fiction:325,close:195,argument:325,personal:550,supplements:375};
const fee=c=>'$'+prices[c.id];
const format=c=>c.area==='College Essays'?'Private':'Small group';

const portraits={
 first:['first-stories-52.webp','first-stories','A child drawing with a red pencil'],
 short:['story-table.jpg','story-workshop','Paper and pencils spread across a worktable'],
 fiction:['creative-21.webp','fiction-and-poetry','An open typewriter on a wooden desk'],
 close:['academic-66.webp','reading-closely','A reader taking notes in a book'],
 argument:['books-32.webp','literary-essay','Clothbound books stacked on a table'],
 personal:['college-43.webp','personal-statement','A tree-lined university archway'],
 supplements:['notebook.jpg','short-supplement','A writer’s desk by a window']
};
const courseUrl=c=>portraits[c.id][1]+'.html';
