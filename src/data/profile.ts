export const profile = {
  name: { en: 'Muath Alharthi', ar: 'معاذ الحارثي' },
  university: { en: 'Taif University', ar: 'جامعة الطائف' },
  discipline: { en: 'Computer Science', ar: 'علوم الحاسب' },
  careerTarget: { en: 'Working toward a Data Analyst role', ar: 'أستهدف مسار محلل بيانات — Data Analyst' },
  skills: [
    { en: 'Data analysis', ar: 'تحليل البيانات', items: ['Excel', 'Google Sheets', 'Pandas', 'NumPy'] },
    { en: 'Databases', ar: 'قواعد البيانات', items: ['SQL', 'MySQL'] },
    { en: 'Visualization & BI', ar: 'التصور المرئي وذكاء الأعمال', items: ['Power BI', 'Tableau'] },
    { en: 'Programming', ar: 'البرمجة', items: ['Python', 'Java', 'JavaScript'] },
  ],
  educationStatus: {en:'BSc Computer Science · expected January 2027',ar:'بكالوريوس علوم الحاسب · التخرج المتوقع يناير 2027'},
  skillSummary: {en:'Independent use of Excel; foundational practical experience with SQL, MySQL, Python (Pandas, NumPy), Power BI, Tableau and Google Sheets. Java and JavaScript were studied.',ar:'استخدام مستقل لـ Excel، ومعرفة تطبيقية أساسية بـ SQL وMySQL وPython (Pandas وNumPy) وPower BI وTableau وGoogle Sheets. درست Java وJavaScript.'},
  analyticalSkills: {en:'Data cleaning, validation, data quality checks, exploratory analysis and data visualization.',ar:'تنظيف البيانات والتحقق منها وفحوصات الجودة والتحليل الاستكشافي وتصور البيانات.'},
  professionalSkills: {en:'Analytical thinking, problem-solving, teamwork and technical communication.',ar:'التفكير التحليلي، وحل المشكلات، والعمل الجماعي، والتواصل التقني.'},
  languages: {en:'Arabic: native · English: upper-intermediate (B2, self-assessed)',ar:'العربية: اللغة الأم · الإنجليزية: فوق المتوسط (B2، تقييم ذاتي)'},
  training: [{
    title:{en:'University IT Intern',ar:'متدرب جامعي في دعم تقنية المعلومات'},
    organization:{en:"Children’s Hospital, Taif",ar:'مستشفى الأطفال، الطائف'},
    responsibilities:{
      en:['Assisted with software installation, configuration and basic troubleshooting.','Checked computer devices and supported users with hardware and software issues.','Assisted with user accounts, password resets and basic access permissions.'],
      ar:['المساعدة في تثبيت البرامج وإعدادها ومعالجة المشكلات التقنية الأساسية.','فحص أجهزة الحاسب ومساعدة المستخدمين في مشكلات الأجهزة والبرامج.','المساعدة في حسابات المستخدمين وإعادة تعيين كلمات المرور وصلاحيات الوصول الأساسية.']
    }
  }],
  // Add only verified, approved public links and documents.
  email: 'csmuathalharthi@gmail.com' as string | null,
  resume: {en:'resume/Muath-Alharthi-CV-EN.pdf' as string | null,ar:'resume/Muath-Alharthi-CV-AR.pdf' as string | null},
  social: [{label:'GitHub',url:'https://github.com/NBRHCS'},{label:'LinkedIn',url:'https://www.linkedin.com/in/muath-muslih-alharthi/'}] as { label: string; url: string }[],
};
