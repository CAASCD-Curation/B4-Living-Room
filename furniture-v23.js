/* Single-color silhouettes; shared geometry and metadata for every furniture view. */
const FURNITURE_V6 = (() => {
  let serial = 0;
  const shapes = {
  'sofa-1': '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M73 26H127Q144 26 146 44L150 71Q134 69 130 92H70Q66 69 50 71L54 44Q56 26 73 26ZM48 77Q62 77 62 91V103H138V91Q138 77 152 77Q166 77 166 92V114Q166 130 150 132L153 143Q154 148 148 148H143Q139 148 138 143L135 133H65L62 143Q61 148 57 148H52Q46 148 47 143L50 132Q34 130 34 114V92Q34 77 48 77Z"/>',
  'sofa-2': '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M53 34H147Q165 34 171 53L175 69Q159 69 155 92H45Q41 69 25 69L29 53Q35 34 53 34ZM26 76Q40 76 40 91V104H160V91Q160 76 174 76Q188 76 188 91Q188 105 177 109V117Q177 130 163 130L166 141Q167 146 161 146H156Q152 146 151 141L148 131H52L49 141Q48 146 44 146H39Q33 146 34 141L37 130Q23 130 23 117V109Q12 105 12 91Q12 76 26 76Z"/>',
  'sofa-3': '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M32 31H61Q72 31 72 43V83H128V43Q128 31 139 31H168Q183 31 183 47V98H17V47Q17 31 32 31ZM79 43H121V76H79ZM27 105H173Q184 105 184 116V127Q184 133 171 133V145H157V133H43V145H29V133Q16 133 16 127V116Q16 105 27 105Z"/>',
  'table-1': '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M53 48H147Q156 48 156 58Q156 68 147 68H140V119Q140 129 130 129V141H115V129H85V141H70V129Q60 129 60 119V68H53Q44 68 44 58Q44 48 53 48ZM91 86Q86 86 86 91Q86 96 91 96H109Q114 96 114 91Q114 86 109 86Z"/>',
  'table-2': '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M31 67H169Q185 67 185 81Q185 95 169 95H167V121H151V138H134V121H66V138H49V121H33V95H31Q15 95 15 81Q15 67 31 67Z"/>',
  'table-3': '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M13 49H63Q70 49 70 58V63Q70 72 63 72H58V124H51V135H40V124H29V135H18V72H13Q6 72 6 63V58Q6 49 13 49ZM79 76H121Q128 76 128 85V89Q128 98 121 98H117V126H109V135H98V126H94V135H83V98H79Q72 98 72 89V85Q72 76 79 76ZM137 39H187Q194 39 194 48V53Q194 62 187 62H182V124H175V135H164V124H153V135H142V62H137Q130 62 130 53V48Q130 39 137 39Z"/>',
  'chair-1': '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M75 20H125Q140 20 140 36V92H60V36Q60 20 75 20ZM62 100H138Q151 100 151 113V128H141V145H126V128H74V145H59V128H49V113Q49 100 62 100Z"/>',
  'chair-2': '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M78 18H122Q141 18 147 34L153 62Q136 61 132 84H68Q64 61 47 62L53 34Q59 18 78 18ZM46 69Q61 69 61 85V98H139V85Q139 69 154 69Q170 69 170 85V111Q170 129 151 131L155 142Q157 148 151 148H145Q141 148 139 143L135 132H65L61 143Q59 148 55 148H49Q43 148 45 142L49 131Q30 129 30 111V85Q30 69 46 69Z"/>',
  'chair-3': '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M75 12H125Q141 12 144 28L149 58Q134 58 130 78H70Q66 58 51 58L56 28Q59 12 75 12ZM47 65Q62 65 62 81V90H138V81Q138 65 153 65Q168 65 168 81V96Q168 111 151 114H49Q32 111 32 96V81Q32 65 47 65ZM46 114H58V139H46ZM142 114H154V139H142ZM66 121H134Q141 121 141 128V135Q141 141 135 141H129V149H116V141H84V149H71V141H65Q59 141 59 135V128Q59 121 66 121Z"/>',
  'light-1': '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M52 58H72Q79 58 79 65V117Q79 124 72 124H52Q45 124 45 117V65Q45 58 52 58ZM79 75H118V57H111V66H79ZM119 22H147Q154 22 156 30L164 50Q166 57 158 57H108Q100 57 102 50L110 30Q112 22 119 22Z"/>',
  'light-2': '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M92 17H139Q148 17 150 26L158 48Q160 55 151 55H79Q70 55 72 48L80 26Q83 17 92 17ZM113 55H124V70H105V131H132Q143 131 143 141V145H64V141Q64 131 75 131H94V61H113Z"/>',
  'light-3': '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M86 11H114Q119 11 119 16Q119 21 114 21H105V49H162V82H152V59H105V99H95V59H48V82H38V49H95V21H86Q81 21 81 16Q81 11 86 11ZM28 83H58L66 104Q68 110 61 110H25Q18 110 20 104ZM85 100H115L124 123Q126 129 119 129H81Q74 129 76 123ZM142 83H172L180 104Q182 110 175 110H139Q132 110 134 104Z"/>',
  cabinet: '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M65 18H96V132H64L60 143Q58 149 52 146Q48 144 50 139L53 130Q43 126 43 113V42Q43 18 65 18ZM104 18H135Q157 18 157 42V113Q157 126 147 130L150 139Q152 144 148 146Q142 149 140 143L136 132H104ZM80 77Q75 77 75 82V97Q75 102 80 102Q85 102 85 97V82Q85 77 80 77ZM120 77Q115 77 115 82V97Q115 102 120 102Q125 102 125 97V82Q125 77 120 77Z"/>',
  mirror: '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M100 12Q148 12 148 65Q148 111 106 119V134H124Q132 134 132 142V146H68V142Q68 134 76 134H94V119Q52 111 52 65Q52 12 100 12ZM100 41L80 58Q74 63 79 68Q83 72 88 68L108 51Q114 46 109 41Q105 37 100 41ZM112 66L92 83Q86 88 91 93Q95 97 100 93L120 76Q126 71 121 66Q117 62 112 66Z"/>',
  bookshelf: '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M43 13H157V140H149V148H137V140H63V148H51V140H43ZM54 25V49H64V25ZM71 25V49H79V25ZM86 25V49H95V25ZM102 25V49H146V25ZM54 60V85H105V60ZM112 60V85H120V60ZM127 60V85H135V60ZM142 60V85H146V60ZM97 96H103V129H97ZM82 109H88V120H82ZM112 109H118V120H112Z"/>',
  drawers: '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M46 19H154Q160 19 160 25Q160 31 154 31H149V77H51V31H46Q40 31 40 25Q40 19 46 19ZM91 48Q86 48 86 53Q86 58 91 58H109Q114 58 114 53Q114 48 109 48ZM51 86H149V112Q149 129 136 133L140 143Q142 148 136 150Q131 152 129 146L125 135H75L71 146Q69 152 64 150Q58 148 60 143L64 133Q51 129 51 112ZM91 103Q86 103 86 108Q86 113 91 113H109Q114 113 114 108Q114 103 109 103Z"/>',
  cart: '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M29 28H50V52H150V29H163V113Q163 126 150 126H50Q37 126 37 113V40H29Q23 40 23 34Q23 28 29 28ZM86 72Q81 72 81 77Q81 82 86 82H116Q121 82 121 77Q121 72 116 72ZM86 99Q81 99 81 104Q81 109 86 109H116Q121 109 121 104Q121 99 116 99ZM51 131A10 10 0 1 1 51 151A10 10 0 1 1 51 131ZM149 131A10 10 0 1 1 149 151A10 10 0 1 1 149 131Z"/>',
  bench: '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M25 56H175Q184 56 184 67V76Q184 87 175 87H166V122H153V140H136V122H64V140H47V122H34V87H25Q16 87 16 76V67Q16 56 25 56Z"/>',
  screen: '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M26 27Q26 16 37 16H60Q71 16 71 27V135H63V146H50V135H26ZM79 27Q79 16 90 16H111Q122 16 122 27V135H79ZM130 27Q130 16 141 16H164Q175 16 175 27V135H151V146H138V135H130Z"/>',
  console: '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M18 57H182Q189 57 189 64Q189 71 182 71H178V129H165V144H152V129H48V144H35V129H22V71H18Q11 71 11 64Q11 57 18 57ZM72 76V121H78V76ZM122 76V121H128V76ZM45 87Q41 87 41 91Q41 95 45 95H55Q59 95 59 91Q59 87 55 87ZM95 87Q91 87 91 91Q91 95 95 95H105Q109 95 109 91Q109 87 105 87ZM145 87Q141 87 141 91Q141 95 145 95H155Q159 95 159 91Q159 87 155 87Z"/>',
  rug: '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M16 22H184V138H16ZM22 10H29V22H22ZM43 10H50V22H43ZM64 10H71V22H64ZM85 10H92V22H85ZM106 10H113V22H106ZM127 10H134V22H127ZM148 10H155V22H148ZM169 10H176V22H169ZM22 138H29V150H22ZM43 138H50V150H43ZM64 138H71V150H64ZM85 138H92V150H85ZM106 138H113V150H106ZM127 138H134V150H127ZM148 138H155V150H148ZM169 138H176V150H169Z"/>',
  lamp: '<path fill="currentColor" fill-rule="evenodd" vector-effect="non-scaling-stroke" d="M81 23H119Q129 23 132 34L144 68Q148 80 135 80H65Q52 80 56 68L68 34Q71 23 81 23ZM94 88H106V126H125Q135 126 135 136Q135 146 125 146H75Q65 146 65 136Q65 126 75 126H94ZM125 80H134V101Q134 106 129 106Q125 106 125 101Z"/>'
};

  const colors = {
    'sofa-1':'#89CAEA','sofa-2':'#00BEFF','sofa-3':'#89CAEA',
    'table-1':'#303735','table-2':'#89CAEA','table-3':'#00BEFF',
    'chair-1':'#89CAEA','chair-2':'#00BEFF','chair-3':'#89CAEA',
    'light-1':'#00BEFF','light-2':'#303735','light-3':'#FFFF00',
    cabinet:'#89CAEA',mirror:'#00BEFF',bookshelf:'#00BEFF',drawers:'#89CAEA',
    cart:'#303735',bench:'#89CAEA',screen:'#00BEFF',console:'#89CAEA',rug:'#F1F0ED',lamp:'#FFFF00'
  };
  const items = [
    {type:'sofa-1',facet:'heat',rank:0,name:'单人会客沙发',english:'Single visitor sofa'},
    {type:'sofa-2',facet:'heat',rank:1,name:'双人沙发',english:'Two-seat sofa'},
    {type:'sofa-3',facet:'heat',rank:2,name:'围合式组合沙发',english:'Conversation sofa'},
    {type:'table-1',facet:'contact',rank:0,name:'小边几',english:'Side table'},
    {type:'table-2',facet:'contact',rank:1,name:'共用茶几',english:'Shared coffee table'},
    {type:'table-3',facet:'contact',rank:2,name:'模块组合茶几',english:'Modular tables'},
    {type:'chair-1',facet:'depth',rank:0,name:'直背会客椅',english:'Straight-back visitor chair'},
    {type:'chair-2',facet:'depth',rank:1,name:'软包扶手椅',english:'Upholstered armchair'},
    {type:'chair-3',facet:'depth',rank:2,name:'可躺休闲椅',english:'Reclining lounge chair'},
    {type:'light-1',facet:'agency',rank:0,name:'单头壁灯',english:'Single wall light'},
    {type:'light-2',facet:'agency',rank:1,name:'可调落地灯',english:'Adjustable floor light'},
    {type:'light-3',facet:'agency',rank:2,name:'多头顶灯',english:'Multi-head pendant'}
  ];
  const decor = ['cabinet','mirror','bookshelf','drawers','cart','bench','screen','console','rug','lamp'];

  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function render(type, opts = {}) {
    const id = `v6-furniture-${++serial}`;
    const draw = shapes[type] || shapes['sofa-2'];
    const labelled = typeof opts.label === 'string' && opts.label.trim();
    const access = labelled ? `role="img" aria-labelledby="${id}-title"` : 'aria-hidden="true"';
    const title = labelled ? `<title id="${id}-title">${escape(opts.label)}</title>` : '';
    const color = colors[type] || colors['sofa-2'];
    return `<svg xmlns="http://www.w3.org/2000/svg" class="furniture-drawing silhouette23" data-furniture-type="${escape(type)}" style="color:${color}" viewBox="0 0 200 160" ${access} focusable="false">${title}<g class="furniture-outline" fill="currentColor" stroke="currentColor" stroke-width=".25" stroke-linecap="round" stroke-linejoin="round">${draw}</g></svg>`;
  }
  return {render, items, decor};
})();
