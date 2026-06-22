/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NewsItem, TeamMember } from './types';

export const SYSTEM_LOGOS = {
  crisp: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXxk1FDI9IhD5wdSeTS1Tl0FM5sun22LZFMEmCGNDMEoWVx1zC3IBxQPlIy3Pj4d1TAi_mZVkEruL5jxn_1AVx345dXYEvypMeUuGKB1Yb_CDQ0FmlJeVWryM29OwackNYV-2QnOn-cwWIdKe6tXS9Zbh-G1Mcv4ZblK3R-TxnkNkPcguG2RjsCi_s5jPTuR9PdLLXljWIbK7D8e499d066FQigXPpDqQj6fv1gpnJBXQ6w7Wil74VadDtoclEHUvUSmZvlfrDT18",
  circularBadge: "https://lh3.googleusercontent.com/aida-public/AB6AXuC3xPqrtk26EW71PcInbhSopuqJbb9JmfgtSBxUWEWRCAVCnb4PY6d5kj9X_tmLdqbp9A8ufcKMcAM9R2GOV5gG-JFAiX_RubYrQbBO-IurUppl0u8uQvKNKbmoxzRIteQx4zGQ3twxHw83KCCc6QVheW9gYkNaajV_mPp9WYhad8Fp1aKxi7E7sFHPNWk-mLk_QqbPjjbR1jAYM64dL19E2qiAoqaG2aU_awYCs8BEtJrPBg5Qtptf5whUTe0MT4AI7ygDLO0lDbE",
  mainLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuwrjPUf9okACIWntjRWHqS889ZgkFDx07wjwRmySyanNLR8qVpmYpjWb9PNRQg8Kv4FBZH0yQlezTjSTNwFXCpDJYvz_H2tWXWKepB4oZyDgqP5_DGgy1z8hZD2VmI4eTvay3eKlRccglezjdvhFssnnDlEDBQK0DAFQpfgKT2RAkWvlD-9EWyrSxOYTzv5RnHHWrprunuFn3yeKtZBu9KK585f7Th52am0icoU2njhIM7lGl8yzJbhA7TtqEtljlbkc6ohOHFPM"
};

export const IMAGES = {
  frontBuildingHero: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAJXBF3ITD1GQ1klNCEw44iy1beA7hTZWvukJDvrM_CkUVXzCg57SUjft4hDdkRFYrVAvUkJP0b3kEpM3Rp3pIZcVkUF4KH9hjmvfYNXYbWHqFS4q8DZsqI4J5uzr5o_DR6BtaI_dwHZRbpS_xaIlbxzN0PSS7wTJlCffrXUPqYhgdSFiGAB6lDETePpFG3zt7Sz_OD4Rcrob9YiVvAyQBUIIjc8AdfPGYkDh_oVENWYQEhD3hK7xNJ9YtIbZcqfrz--NE6apSfko",
  primaryChildrenClass: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMJbyqi0fdGOfEP9hKZfEFS8Ce54MzdjtzQ1CLXFzg2pOCnefII7wXeeWsDBE77bD6Rwnj2eCAMmRb7yadOwwjP0K9zTbKRkvrj1LJCu9OtZWzlEAaRNSWe7C0jjXLh9qF3y5P4rSjBHcX9HOrjIovNauo37mg7Y9C2D41UdyDnfHCOED2YfQuX8zjgELpQuXmuozTb0SJrqpWWH1pz1jv5NjRK5cG7TC-eNwKMrXJnlO1PCxpkomLWcRCvNYwwfjINjmkX8tO420",
  newsGraduation: "https://lh3.googleusercontent.com/aida-public/AB6AXuC45H-KCEbkDFHu9hyYchIWeE0EKLR3SsRNIpJnokFB6xYgPdCMSW7XwmrjjYI8xLbb3l3qAXjYXeFTHZWbFRX6ms46QkC4FXh3tXoA30dzh_YUhGPK72TdxcTzglWA2Zhsa_9MAy5rZbqO_qL6VvHlYQolv3J41hA4TJUc7Ql0jdbpZkpv9PxgOKLHe_xLPGrKGCLLVBXRp8oqIMpWYKN-XiM7nQjExDxWvxgKssNfa3AGLMwOZ301nczNeXh3EBqgtBqHzJ1c0PY",
  newsLab: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfLAodExXDg5n8dX20JOsiXqYD0ayEdF5eHVy9CR12sP1Dkcf-0yAM0G7qQ_Q1nAbpnCK6t5Aj2UqsYoO8sHfWn5914NHA0M11DUDjQwsDZ0uw0dcBGwDDjyt5h9lEC8mMEkXNo72WN41Vgetxt6lOXpA_hZlRBbiGIMqpEOAfaM1mEvpD8da6Tja6YlPWUBH6yRxWs3pcTwcNCoT8l_HwRc4dMPJZdp46CHj6CYgPIVV16igjEvJOQyAl3gKThGOjJCPRgMCSQIE",
  newsFieldTrip: "https://lh3.googleusercontent.com/aida-public/AB6AXuCs7oLjEusgimpvD2au7Nz2M_KIFjKfwIkB_F52OGDOAgKfqZ07qY02n-iLyYkxnYiMNpZ_w9bnkrp0YpjY2lbI4FZZSucy1Ml4RGKYs74gJDjl7R8XQdEFyelCSQeF3whBeN5S1GAWH4Gba07uAFPdWHpltcrgTK5Z_eo1gvDiLANJmyvqho2_JTqdq7Embvbhh37qNeEa4XiS_OHqDnFPjOEAckbHNoPxJJuS342szsZueg6WA9DGr8Ug1pwsmaLUVUb7TqThR8w",
  historyOldBuilding: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvMdmBhaVdL7z1-Aw_JPv13_EF_WmgR8LJRajwDP9mftwxdAGUSMnwaOPgy2WdjKQMyNAaqp08XPEYk1T3Lc30_viRDjPTpa9YNpfciEdCb_62Su6mBtAOtOxzYZsUYKpwfsw0Upp5Y227XuVQTX0bL0xMMmN6c93qhKuXwKtIsi9cRhMKTx22OAy5qqtMmMmQ_YYNO15wvKykJetafPc4-4kCvf1LmX4K0g_tPzntSXRijAKRdaPvO-cnePDhND1W66gFy79lLrg",
  historyComputerLab: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2HVFhVFX_EHMVQ0f-fWkgrMWD_uLUbpUz-RCEmzlxID8AonHCEJQxcT8MS4uBmmW4ov2lD-SDXFuo6NrL1BEynib_lMH5O_VN7hhQP3eQhfx8v3lDdDdPxI9G-KD-nPNPtxUWCETF7HN2sPjuBAKndp7MNr7HFTeHA-LbospL5cCO-NR2wPqoucM-eLGUyE4GQgEuat-AegEDOD2gJSoYZKweYtaDfTc_-DBZR8js4r1sysIxngKGKkRQ_cKuU7t5S6QzHR2W4Vs",
  historyGraduation: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1L9NgJz-T2ve4lihfrZpc_9e0unykcF5ZFQzeqQ6mMK5CMaKp8To2Qzc1Usa8rrsARrG2jfjjvhxC6H_1-6dG2UOFt7ni7iWJgAFiBlrRYzuafkUVTbOhCn76vy_eUftVC2RpPyoLbf-yjdw49hNbB0EkwJpK8lYf-Z5tyuD4XCZaWV-DviX7jdRGKL8z0odxi85Ja3hqD8hxSBATxkvtMnvS8w6Y4O-9Td0CLfC4GpAzlTPQ0EkiCTfZa9qgB6hHuXYVjvShDas",
  historyCampusAerial: "https://lh3.googleusercontent.com/aida-public/AB6AXuAA7Ts-8mcJA1fZIoGlcIOV4ltTDrJ24TO9n6XgIHK22PltlYk0w9o57Jklf1ZK2Ox8-jDdwVPuK-rEFi0pHGOqQj8fIkQlAnJ2VCjRxKQEp7S7cKrQhbj64JhPjLfjF1Cl_KzFmeQMysDgRwqkhZFAG4ZmCtn_11HANGkHEb6gIEdsxXd6Kle_apdKjPsg_Df7qPN0qtXrJ8ArCPHCLQYjk5cedexPSE_RNVE86S8IUgqYuGeZFo2LvdIcS65fSG0CWnQzIzyxof8",
  contactHero: "https://lh3.googleusercontent.com/aida-public/AB6AXuCq7ViGi4YSl7UpdDwsvua_JWv2kps-68ljn4UlASCoCG8QuncdVSQF9N628SsD5R1ukEWDQ-6tZvL-Tc08Ju8agcpyaQikxSEmwfzgPb7gh5osB1BYBEGs3LWrn5NZADmAy82R1kvMcM_wPSYMjDitXL6sYyLe42k7Oju2XFMJEi3h23WCHK1QRVhxVSPDmsmY7g0ofFKTPQjJB2sS0ykn25TTFBiOf07fmcfFAlAL0ILnfQ_JLQ5lx_h9eUDugy5Q9zNEkcF6qIE",
  aboutHero: "https://lh3.googleusercontent.com/aida-public/AB6AXuAguL0o5YyUSR8eP90YKVTHcEDfmbSTK92pvLbKeG5eQCzIzw04B4aTqRIafpWH_cnsF_Kb_K0zFsWx6ulJ_D26R7btWep2A6LPCUk09qPOPIsSqJO8vw98e61--xE1_RnPJT5oqQmwFKcuakuDDASafDXWlOIca9FA8oQdyj08j2KGU2bW8N0FJybgxy2WiY-uR-p02mXmM-cW_QTRXuFITe15ymyVuaeo5iKolfZuQKDhjtfPZYF6fXuYl3IKgTmThheHPrays04",
  mapSnapshot: "https://lh3.googleusercontent.com/aida-public/AB6AXuDR9Vu9J82h_z-rC-grZb5_v0itSe-cLDzkhiPYfWrFEJeuFyB4thbFiOWeMIXTbk4fyAnnJdOlFrLe9VJZHPbxkTdhYYPADO9xMv-sgT2s-W0iwgg2sdsBshW_S1xCS5egRVcwPggXyZ5UYOx5fuJkqmYwu8lt-W9_iJRCNdEtahxR3TIupKJ7BpxXmdRSlbqV_ZbDUcP9v7JAb9bSp138JdfLwLOmkiHJuk9eou0awbeMHiJH4W1j98Okk5IUtk4c9AesdtPup60"
};

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "news-1",
    title: "Dabaal-degga Maalinta Qalanjabinta",
    date: "October 24, 2024",
    tag: "WAR CUSUB",
    image: IMAGES.newsGraduation,
    description: "Waxaan si heersare ah u qabanay xafladda qalinjabinta ee dufcadii ugu dambaysay, oo ay ka qayb-galeen mas'uuliyiin, waalidiin iyo macallimiin.",
    content: "Xafladda qalin-jabinta ee sanad dugsiyeedka 2023/2024 ayaa si heersare ah uga qabsoontay xarunta iskuulka. Munaasabaddan weyn ayaa lagu maamuusay ardayda dhameysatay heerka dhexe ee dugsiga, iyadoo waalidiin badan iyo mas'uuliyiin ka tirsan wasaaradda waxbarashada ay goobjoog ka ahaayeen. Maamulaha iskuulka Eng. Mohamed Ali ayaa dhiiri-gelin iyo hambalyo u diray dhamaan ardayda guuleysatay, asagoo ballan-qaaday in dugsiga uu mar kasta ku dadaali doono kor u qaadista tayada waxbarashada."
  },
  {
    id: "news-2",
    title: "Tartanka Sayniska & Tiknoolajiyadda",
    date: "October 15, 2024",
    image: IMAGES.newsLab,
    description: "Ardayda dugsiga Al-Fajr ayaa soo bandhigay hal-abuurro la yaab leh intii uu socday tartanka sayniska sanadlaha ah.",
    content: "Dugsiga Al-Fajr waxaa lagu qabtay bandhigga sannadlaha ah ee sayniska iyo hal-abuurka tiknoolajiyadda. Ardayda ayaa soo bandhigay mashaariic la yaab leh oo ay ku dhex diyaariyeen shaybaarka iskuulka kuwaas oo xal u ah dhibaatooyinka bulshada ku xeeran. Qaybaha ugu xiisaha badnaa waxaa ka mid ahaa mashaariicda tamarta la cusboonaysiiyo iyo ilaalinta deegaanka. Macallimiinta sayniska ayaa sheegay in hal-abuurkani muujinayo kartida iyo garaadka sare ee ardayda dalkeena."
  },
  {
    id: "news-3",
    title: "Booqashada Goobaha Taariikhiga ah",
    date: "October 05, 2024",
    image: IMAGES.newsFieldTrip,
    description: "Safarkii aqoon kororsiga ahaa ee ay ardayda dugsiga Al-Fajr ku tageen goobaha muhiimka ah ee dalka, gaar ahaan matxafka iyo dekedda.",
    content: "Dugsiga Al-Fajr wuxuu ardaydisa u qabanqaabiyey safar waxbarasho iyo mid dhaqameed oo aad u xiiso baddan. Waxay booqdeen qaar ka mid ah goobaha taariikhiga ah iyo matxafyada ku yaal dalka si ay kor ugu qaadaan fahamka taariikhda iyo bulshada. Safarkan ayaa qayb ka ah qorshaha dugsiga ee ah 'Aqoonta dibadda fasalka' kaas oo ujeeddadiisu tahay in ardaydu si toos ah u indha-indheeyaan waxyaabihii ay fasalka ku barteen."
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Eng. Mohamed Ali",
    role: "Maamulaha Guud",
    experience: "In ka badan 15 sano oo waayo-aragnimo u leh hogaaminta waxbarashada.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCriZZFaa3yuANq9jqItIc4kqxFY7fxAzfyqtvrbvjCsIsKSjoREXYGAAq1jMiAY7NSoETwkpjPsCh4O6_2RiCnUGZxdbVE227bzpVWU_j0ifAkpgZHXXF0KgmVcgqtdS52q4WTCZQWqjtx--jlHz6laN_xn6GZx9KnFMWZ_gVixwIJQgLExOuoQ_CsRuFFz0KG5r_9jnmNUe6XOHuEvEXoodSYN0hz9VS5_5b8ZWbJluBDB0QEdNkD6W3cs81vMHyd-Cbk9EfTF8w"
  },
  {
    name: "Drs. Sahra Ahmed",
    role: "Agaasimaha Waxbarashada",
    experience: "Khubaro ku takhasustay horumarinta manhajka iyo barbaarinta carruurta.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpMARV0dLwBGcuHhBZv6i2gQwlDE6Qc6QS34lYqDOtx7iJeoL-vFD6SSN4AXXMLzo6Eu5DuGdJUU50o_LJAZRxTSztGx06ZZl7msaLdgUGaNGHvwZtNr3vtnqve6U5HUZL5grr4LgYqamZ2HwmUxsQ4PR9GCvRJA9Zd7-qJnVYUPjlOM3fXIHCHaJekAcScYytpQFvgdl6w5GNiGDzgsWl1o75cZ-BU4JwBwzdYeq84PX-_e5LWXgb59U5lQz9UhWG1boibwKN5Fs"
  },
  {
    name: "Ust. Abdirahman Omar",
    role: "Maamulaha Hawlgallada",
    experience: "Mas'uulka xaqiijinta habsami u socodka maalinlaha ah ee dugsiga.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_Zwmjc4UiScAeyYhXTlJBtTzOwMM5GlgGfREM1PKQLfxYgtqmyNP1gi4MjmUwO5teAy-36pArvlBQiz69PXTT17tW4-ul9ptPlAYMmVfhrboZvClRnmxqwdvP1PlWhfSo5DgSfYrBe2yUORnUmal9SsYA_ghakiWtN3vUe-F4z9HztPfbK5YEi6ZvLv7umAhj9-yjXd-vRaY3Al7b7bmF5eLKpqwAHcEGDr4Bwlx4vQ1qpPC7fYvYaB8MrIoFxAK-8QqRlXkgAQY"
  }
];

export const SCHOOL_VALUES = [
  { id: "v1", title: "Tayo", icon: "school", desc: "Bixinta adeeg waxbarasho oo heerkeedu aad u sarreeyo si ardaygii naga baxa uu u noqdo mid ku qalabaysan cilmi rasmi ah." },
  { id: "v2", title: "Anshax", icon: "gavel", desc: "Barbaarinta saxda ah iyo dhisidda dabeecad suuban oo ku dayasho mudan oo waafaqsan dhaqanka iyo diinteena suuban." },
  { id: "v3", title: "Wada-shaqayn", icon: "diversity_3", desc: "Isku xirka macalimiinta, waalidiinta iyo maamulka si wadajir ah loogu taageero guusha iyo mustaqbalka ardayga." },
  { id: "v4", title: "Curinta", icon: "lightbulb", desc: "Kordhinta fikirka madaxa banaan iyo hal-abuurka sayniska iyo farsamada gacanta ee mustaqbalka." }
];

export const INITIAL_APPLICATIONS = [
  {
    id: "APP-0205",
    studentName: "Anas Bashir Mohamed",
    studentAge: 7,
    studentGender: "wiil",
    gradeApplied: "Primary - Grade 1",
    parentName: "Bashir Mohamed Ahmed",
    parentPhone: "+252 61 556677",
    parentEmail: "bashir.mohamedu@gmail.com",
    previousSchool: "Al-Baraka Kindergarten",
    submittedAt: "2026-06-20T10:30:00Z",
    status: "Approved",
    applicationNotes: "Student performed excellently in the readiness evaluation. Ready for enrollment."
  },
  {
    id: "APP-0284",
    studentName: "Muna Abdi Aden",
    studentAge: 12,
    studentGender: "gabar",
    gradeApplied: "Intermediate - Grade 7",
    parentName: "Abdi Aden Hersi",
    parentPhone: "+252 61 778899",
    parentEmail: "abdiaaden@hotmail.com",
    previousSchool: "Elite Elementary School",
    submittedAt: "2026-06-21T14:15:00Z",
    status: "Pending Review",
    applicationNotes: "Waiting for student academic records from previous school."
  }
];
