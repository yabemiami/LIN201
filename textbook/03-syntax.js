/* Textbook notes. Page numbers are the printed pages of Fromkin, Rodman & Hyams, An Introduction to Language, 11e. */
LIN201.textbook([
  { slide: 's01', item: 1, pages: "P77", html: `
<ul>
<li><span class="pg">P77</span> <strong>Syntax</strong> is the part of the grammar that represents a speaker's knowledge of sentences and their structures. Its rules define word order and the <strong>grammatical relations</strong> of a sentence (who did what to whom).</li>
</ul>` },
  { slide: 's01', item: 3, pages: "P75 to 77", html: `
<ul>
<li><span class="pg">P77</span> Sentences are built from finitely many discrete units combined by rules, so languages "make infinite use of finite means."</li>
</ul>` },
  { slide: 's01', item: 6, pages: "P94 and 95", html: `
<p class="own">Your slide cites p75; in the 11th edition embedding is treated under recursion, P94 and 95.</p>
<ul>
<li><span class="pg">P94</span> <strong>Recursive rules</strong>: CP and S rules call each other, so a sentence can contain a sentence without limit.</li>
<li><span class="pg">P95</span> Recursion lets a finite grammar generate infinitely many sentences; real limits on length are matters of performance, not competence.</li>
</ul>` },
  { slide: 's01', item: 9, pages: "P77, P94 and 95", html: `
<ul>
<li><span class="pg">P77</span> The rules are finite, yet the set of sentences is limitless, like the rule that generates all even numbers.</li>
<li><span class="pg">P95</span> Recursive rules are what make this possible.</li>
</ul>` },
  { slide: 's02', item: 1, pages: "P78", html: `
<ul>
<li><span class="pg">P78</span> Grammaticality and meaningfulness are not the same thing: a sentence can be well formed yet nonsensical, and we can understand some sentences that are not well formed.</li>
</ul>` },
  { slide: 's02', item: 2, pages: "P78, P88", html: `
<ul>
<li><span class="pg">P78</span> <em>Colorless green ideas sleep furiously</em> is syntactically well formed but makes no sense.</li>
<li><span class="pg">P88</span> We still recognize each word's category and know they fit English word order.</li>
</ul>` },
  { slide: 's02', item: 3, pages: "P271 and 272", html: `
<p class="own"><em>I pays my bills</em> is your own example; the book discusses dialect grammar in Chapter 7.</p>
<ul>
<li><span class="pg">P271 and 272</span> Regional dialects differ in pronunciation and also in grammar, and speakers notice those differences.</li>
</ul>` },
  { slide: 's02', item: 4, pages: "P205", html: `
<p class="own">Your own example.</p>
<ul>
<li><span class="pg">P205</span> A foreign accent comes from applying the sound rules of one's first language to another language.</li>
</ul>` },
  { slide: 's02', item: 5, pages: "P78", html: `
<ul>
<li><span class="pg">P78</span> The book uses Yoda too: his word order is wrong for English, yet we interpret what he says to Luke Skywalker.</li>
</ul>` },
  { slide: 's03', item: 1, pages: "P79 to 81", html: `
<ul>
<li><span class="pg">P79</span> Sentences have hierarchical structure: words group into units called <strong>constituents</strong>.</li>
<li><span class="pg">P80</span> Constituents can be shown with trees or brackets, as in <em>[found [a puppy]]</em>.</li>
<li><span class="pg">P81</span> Tests of constituency, such as standing alone, replacement by a pronoun, and "move as a unit."</li>
</ul>` },
  { slide: 's03', item: 4, pages: "P79 to 81", html: `
<p class="own">The hippo sentences are your own example.</p>
<ul>
<li><span class="pg">P81</span> Groups of words that can move together or be replaced together form a constituent.</li>
</ul>` },
  { slide: 's04', item: 1, pages: "P82 to 84", html: `
<p class="own">Your sentence follows the book's telescope example.</p>
<ul>
<li><span class="pg">P82 and 83</span> <strong>Structural ambiguity</strong>: <em>Sue saw the man with the telescope</em> has two meanings because it has two trees.</li>
<li><span class="pg">P84</span> Structural ambiguity is strong evidence that sentences have hierarchical structure.</li>
</ul>` },
  { slide: 's05', item: 5, pages: "P84 to 87", html: `
<ul>
<li><span class="pg">P84</span> A <strong>syntactic category</strong> (a "part of speech") is a group of expressions that can substitute for each other without loss of grammaticality.</li>
<li><span class="pg">P85 to 87</span> Categories include NP, VP, AP and PP, and functional categories such as determiners, T (auxiliaries and tense) and complementizers.</li>
</ul>` },
  { slide: 's05', item: 6, pages: "P77, P90", html: `
<ul>
<li><span class="pg">P77</span> Syntax specifies word order and grammatical relations such as subject and object.</li>
<li><span class="pg">P90</span> Trees define those relations precisely: the subject is the NP directly under S.</li>
</ul>` },
  { slide: 's06', item: 1, pages: "P88 to 90", html: `
<ul>
<li><span class="pg">P88 to 90</span> Phrase structure trees show categories, linear order and hierarchical grouping at once.</li>
</ul>` },
  { slide: 's06', item: 3, pages: "P132", html: `
<p class="own">Binary branching is not argued for in the chapter; it appears only as a challenge exercise.</p>
<ul>
<li><span class="pg">P132</span> "X-bar theory demands binary branching": an end-of-chapter research exercise.</li>
</ul>` },
  { slide: 's07', item: 1, pages: "P90 to 93", html: `
<ul>
<li><span class="pg">P90</span> <strong>Phrase structure rules</strong> specify the well-formed structures of a language, for example S → NP VP and NP → Det N.</li>
<li><span class="pg">P93</span> The rules can be used as a guide for building trees.</li>
</ul>` },
  { slide: 's08', item: 4, pages: "P97", html: `
<ul>
<li><span class="pg">P97</span> Verbs select their complements (<strong>C-selection</strong> or <strong>subcategorization</strong>): <em>find</em> is transitive, <em>sleep</em> intransitive, and <em>eat</em> optionally transitive.</li>
</ul>` },
  { slide: 's09', item: 1, pages: "P87, P91 and 92", html: `
<ul>
<li><span class="pg">P87</span> <strong>Complementizers</strong> such as <em>that</em>, <em>for</em> and <em>if</em> introduce embedded sentences.</li>
<li><span class="pg">P92</span> Rule CP → C S: a CP contains a complementizer followed by a sentence.</li>
</ul>` },
  { slide: 's09', item: 5, pages: "P92, P100", html: `
<ul>
<li><span class="pg">P92</span> The PP rule: PP → P NP.</li>
<li><span class="pg">P100</span> English PPs are head first; head-final languages such as Japanese have postpositions.</li>
</ul>` },
  { slide: 's10', item: 6, pages: "P94 and 95", html: `
<ul>
<li><span class="pg">P94 and 95</span> VP → V CP and CP → C S form a recursive set, so sentences can be embedded without limit.</li>
</ul>` },
  { slide: 's11', item: 8, pages: "P96 to 100", html: `
<ul>
<li><span class="pg">P96</span> Every phrase has a <strong>head</strong> whose properties determine the phrase: a VP is headed by V, a PP by P.</li>
<li><span class="pg">P99 and 100</span> The <strong>X-bar schema</strong> captures what all phrases share, and it is hypothesized to be part of Universal Grammar.</li>
</ul>` },
  { slide: 's12', item: 3, pages: "P101 and 102", html: `
<p class="own">The book does not attribute this to Chomsky (1989).</p>
<ul>
<li><span class="pg">P101</span> Tense gives the event a time frame; English marks present and past on the verb.</li>
<li><span class="pg">P102</span> Linguists therefore treat sentences as <strong>TPs</strong> (Tense Phrases) headed by T, with the subject as the specifier.</li>
</ul>` },
  { slide: 's13', item: 1, pages: "P102", html: `
<ul>
<li><span class="pg">P102</span> S becomes TP: the subject is the specifier of TP, and T heads the sentence.</li>
</ul>` },
  { slide: 's13', item: 2, pages: "P99 and 100", html: `
<ul>
<li><span class="pg">P99 and 100</span> One X-bar schema for all categories is economical, and it is hypothesized to be part of UG.</li>
</ul>` },
  { slide: 's14', item: 1, pages: "P98", html: `
<ul>
<li><span class="pg">P98</span> <strong>Specifiers</strong> precede the head: <em>the</em> in <em>the mother of James Whistler</em>, or a possessive (<em>Nellie's ball</em>).</li>
</ul>` },
  { slide: 's14', item: 3, pages: "P102", html: `
<ul>
<li><span class="pg">P102</span> For TPs, the specifier is the subject.</li>
</ul>` },
  { slide: 's15', item: 1, pages: "P98 to 100", html: `
<ul>
<li><span class="pg">P98</span> Specifiers.</li>
<li><span class="pg">P99 and 100</span> The X-bar schema: head, complement (sister of the head), specifier, and the intermediate X-bar level.</li>
</ul>` },
  { slide: 's16', item: 1, pages: "P98", html: `
<ul>
<li><span class="pg">P98</span> APs and PPs have specifiers too: <em>Jane</em> is the specifier of the AP <em>wary of snakes</em> in the book's example.</li>
</ul>` },
  { slide: 's17', item: 1, pages: "P98, P107", html: `
<p class="own">The Grammy example and the agreement analysis are your own.</p>
<ul>
<li><span class="pg">P98</span> The determiner is the specifier of NP.</li>
<li><span class="pg">P107</span> <strong>Agreement</strong> must be stated in terms of structure, not linear order.</li>
</ul>` },
  { slide: 's19', item: 1, pages: "P96 and 97", html: `
<ul>
<li><span class="pg">P96 and 97</span> Complements are required by the head: some prepositions and verbs must have their object.</li>
</ul>` },
  { slide: 's20', item: 2, pages: "P107 and 108", html: `
<p class="own">The Spanish data are your own.</p>
<ul>
<li><span class="pg">P107</span> <strong>Subject-verb agreement</strong>: in many languages, including English, the verb must agree with the subject.</li>
<li><span class="pg">P108</span> Agreement holds between the head of the subject NP and the verb, however far apart they are: <strong>structure dependency</strong>, a principle of UG.</li>
</ul>` },
  { slide: 's21', item: 2, pages: "P107 and 108", html: `
<p class="own">Spec-Head agreement is your own framing; the book states agreement structurally but without that name.</p>
<ul>
<li><span class="pg">P108</span> Agreement depends on structure, not on what word comes next.</li>
</ul>` },
  { slide: 's23', item: 1, pages: "P109 to 111, P114 and 115", html: `
<ul>
<li><span class="pg">P109 and 110</span> <strong>Yes-no questions</strong>: the auxiliary moves to the front, a <strong>transformational rule</strong>.</li>
<li><span class="pg">P114 and 115</span> <strong>Wh questions</strong>: the wh phrase moves to the front, after the verb's requirements are met in its original position.</li>
</ul>` },
  { slide: 's25', item: 2, pages: "P111", html: `
<ul>
<li><span class="pg">P111</span> Structures before transformations are <strong>deep structures</strong> (d-structures); structures after are <strong>surface structures</strong> (s-structures).</li>
</ul>` },
  { slide: 's26', item: 1, pages: "P111", html: `
<p class="own">The book does not cite Chomsky (1962).</p>
<ul>
<li><span class="pg">P111</span> Deep structures are generated by the phrase structure rules; transformations map them to surface structures. If none apply, the two are the same.</li>
</ul>` },
  { slide: 's27', item: 1, pages: "P113, P119", html: `
<p class="own">Move-α is your addition, as the slide says.</p>
<ul>
<li><span class="pg">P113</span> Some verbs can raise from V to T and then move again.</li>
<li><span class="pg">P119</span> In Dutch questions the modal or main verb moves; English main verbs do not, so <em>do</em> appears instead.</li>
</ul>` },
  { slide: 's28', item: 1, pages: "P118 to 121", html: `
<ul>
<li><span class="pg">P118</span> <strong>UG Principles and Parameters</strong>: UG gives the basic design, and languages vary at <strong>parameters</strong>, like houses with one floor plan and different finishes.</li>
<li><span class="pg">P120 and 121</span> Children set parameters very quickly from the input.</li>
</ul>` },
  { slide: 's28', item: 2, pages: "P118", web: [{"title": "Order of Subject, Object and Verb", "source": "Matthew S. Dryer, World Atlas of Language Structures", "url": "https://wals.info/chapter/81", "note": "counts for 1,376 languages: SOV 564, SVO 488, VSO 95, VOS 25, OVS 11, OSV 4, and 189 with no dominant order."}], html: `
<p class="own">The percentages are not from the book.</p>
<ul>
<li><span class="pg">P118</span> English is head-initial; Japanese is head-final.</li>
</ul>` },
  { slide: 's29', item: 1, pages: "P100 and 101, P118", html: `
<ul>
<li><span class="pg">P100</span> Japanese is an OV language: complements precede heads.</li>
<li><span class="pg">P101</span> A child learning Japanese knows that all complements precede their heads, not just objects.</li>
<li><span class="pg">P118</span> Head position is a parameter of UG.</li>
</ul>` },
  { slide: 's30', item: 1, pages: "P109 and 110", html: `
<p class="own">The Japanese <em>no</em> question is your own example.</p>
<ul>
<li><span class="pg">P109 and 110</span> English forms yes-no questions by moving the auxiliary; languages differ in how they mark questions.</li>
</ul>` },
  { slide: 's32', item: 1, pages: "P118 to 121", web: [{"title": "Order of Subject, Object and Verb", "source": "Matthew S. Dryer, World Atlas of Language Structures", "url": "https://wals.info/chapter/81", "note": "counts for 1,376 languages: SOV 564, SVO 488, VSO 95, VOS 25, OVS 11, OSV 4, and 189 with no dominant order."}], html: `
<ul>
<li><span class="pg">P118 to 121</span> Principles are universal; parameters such as head position vary.</li>
</ul>` },
  { slide: 's33', item: 1, pages: "P113, P119", html: `
<p class="own">Deriving VSO by verb movement is your own analysis.</p>
<ul>
<li><span class="pg">P113</span> Verbs raising from V to T.</li>
<li><span class="pg">P119</span> Verb movement in Dutch questions.</li>
</ul>` },
  { slide: 's34', item: 1, pages: "P99 and 100", html: `
<ul>
<li><span class="pg">P99 and 100</span> The X-bar schema and how PS rules are rewritten to follow it.</li>
</ul>` }
]);
