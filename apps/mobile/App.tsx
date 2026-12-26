import React, { useMemo, useState } from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, Pressable, View } from "react-native";

type Role = "Student" | "Teacher" | "Parent" | "Admin";
type Tab = "Home" | "Academy" | "Study Lab" | "Library" | "Progress";
const roles: Role[] = ["Student", "Teacher", "Parent", "Admin"];
const tabs: { label: Tab; glyph: string }[] = [
  { label: "Home", glyph: "⌂" }, { label: "Academy", glyph: "▤" },
  { label: "Study Lab", glyph: "✳" }, { label: "Library", glyph: "▧" },
  { label: "Progress", glyph: "↗" }
];
const subjects = [
  { name: "Biology", detail: "Cell structure · 8 lessons", tone: "#E5EEE5", mark: "BIO" },
  { name: "Mathematics", detail: "Algebra · 6 lessons", tone: "#E4EBF1", mark: "MTH" },
  { name: "English", detail: "Reading · 5 lessons", tone: "#F0E9DB", mark: "ENG" },
  { name: "Physics", detail: "Energy · 7 lessons", tone: "#EEE5E2", mark: "PHY" }
];
const tools = [
  { name: "Study notes", desc: "Clear, structured explanations", mark: "≋" },
  { name: "Flashcards", desc: "Remember key terms and ideas", mark: "▤" },
  { name: "Practice questions", desc: "MCQ, true/false and short answers", mark: "⌁" },
  { name: "AI tutor", desc: "Ask questions about your material", mark: "✳" }
];

export default function App() {
  const [role, setRole] = useState<Role>("Student");
  const [tab, setTab] = useState<Tab>("Home");
  const [subject, setSubject] = useState("Biology");
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState(false);
  const [completed, setCompleted] = useState<string[]>([]);
  const tasks = useMemo(() => role === "Teacher"
    ? ["Review learner submissions", "Publish the next lesson", "Check class progress"]
    : role === "Parent"
    ? ["Review weekly learning report", "Check upcoming assignments", "Encourage your learner"]
    : role === "Admin"
    ? ["Review pending content", "Check course catalog", "Review platform activity"]
    : ["Read your cell structure notes", "Complete a practice quiz", "Revise 8 flashcards"], [role]);
  const toggleTask = (task: string) => setCompleted(old => old.includes(task) ? old.filter(x => x !== task) : [...old, task]);
  const title = role === "Student" ? "Your next chapter starts here."
    : role === "Teacher" ? "Your teaching space."
    : role === "Parent" ? "Stay close to their progress."
    : "Your learning ecosystem.";

  const Header = () => <View style={styles.header}>
    <View><Text style={styles.brand}>ETHIO<Text style={styles.brandLight}>LEARN</Text><Text style={styles.brandDot}>.</Text></Text><Text style={styles.headerCaption}>ONE SPACE. EVERY WAY TO LEARN.</Text></View>
    <View style={styles.avatar}><Text style={styles.avatarText}>{role[0]}</Text></View>
  </View>;

  const SectionTitle = ({ eyebrow, heading, note }: { eyebrow: string; heading: string; note?: string }) =>
    <View style={styles.sectionTitle}><Text style={styles.eyebrow}>{eyebrow}</Text><Text style={styles.heading}>{heading}</Text>{note ? <Text style={styles.muted}>{note}</Text> : null}</View>;

  const renderHome = () => <View>
    <View style={styles.hero}>
      <Text style={styles.eyebrowLight}>YOUR LEARNING SPACE / 2027</Text>
      <Text style={styles.heroTitle}>{title}</Text>
      <Text style={styles.heroText}>Lessons, study tools and progress — connected in one place.</Text>
      <Pressable style={styles.heroButton} onPress={() => setTab(role === "Student" ? "Academy" : "Progress")}><Text style={styles.heroButtonText}>Continue learning  ↗</Text></Pressable>
      <Text style={styles.heroIndex}>LEARN  /  EXPLORE  /  BECOME</Text>
    </View>
    <View style={styles.metrics}>
      <View style={styles.metric}><Text style={styles.metricLabel}>THIS WEEK</Text><Text style={styles.metricValue}>4.2h</Text><Text style={styles.metricNote}>Study activity · sample</Text></View>
      <View style={styles.metric}><Text style={styles.metricLabel}>LEARNING STREAK</Text><Text style={styles.metricValue}>06</Text><Text style={styles.metricNote}>Days · sample</Text></View>
    </View>
    <SectionTitle eyebrow="YOUR NEXT STEPS" heading="A little progress adds up." note="Your suggested actions for today." />
    <View style={styles.panel}>
      <View style={styles.progressTrack}><View style={[styles.progressFill,{width:`${(completed.length/tasks.length*100)}%`}]}/></View>
      <Text style={styles.progressLabel}>{completed.length} OF {tasks.length} COMPLETED</Text>
      {tasks.map(task => <Pressable key={task} style={styles.task} onPress={() => toggleTask(task)}><View style={[styles.check,completed.includes(task)&&styles.checked]}>{completed.includes(task)?<Text style={styles.checkGlyph}>✓</Text>:null}</View><Text style={[styles.taskText,completed.includes(task)&&styles.taskDone]}>{task}</Text></Pressable>)}
    </View>
    <SectionTitle eyebrow="YOUR CONNECTED TOOLS" heading="Everything works together." />
    <View style={styles.quickGrid}>
      <Pressable style={styles.quickCard} onPress={() => setTab("Academy")}><Text style={styles.quickMark}>▤</Text><Text style={styles.quickTitle}>Homeschool Academy</Text><Text style={styles.quickDesc}>Courses and lessons</Text></Pressable>
      <Pressable style={styles.quickCard} onPress={() => setTab("Study Lab")}><Text style={styles.quickMark}>✳</Text><Text style={styles.quickTitle}>AI Study Lab</Text><Text style={styles.quickDesc}>Understand your materials</Text></Pressable>
    </View>
  </View>;

  const renderAcademy = () => <View><SectionTitle eyebrow="HOMESCHOOL ACADEMY" heading="Find your next subject." note="A structured path from curriculum to lesson to practice." />
    {subjects.map(item => <Pressable key={item.name} onPress={() => setSubject(item.name)} style={[styles.subjectCard,subject===item.name&&styles.subjectSelected]}><View style={[styles.subjectMark,{backgroundColor:item.tone}]}><Text style={styles.subjectMarkText}>{item.mark}</Text></View><View style={{flex:1}}><Text style={styles.subjectName}>{item.name}</Text><Text style={styles.subjectDetail}>{item.detail}</Text></View><Text style={styles.arrow}>↗</Text></Pressable>)}
    <View style={styles.infoBox}><Text style={styles.infoTitle}>{subject} learning path</Text><Text style={styles.muted}>Choose a unit, open a lesson, watch or read the material, then send it to Study Lab to create revision resources.</Text><Pressable style={styles.darkButton} onPress={() => setTab("Study Lab")}><Text style={styles.darkButtonText}>Study this subject ↗</Text></Pressable></View>
  </View>;

  const renderStudyLab = () => <View><SectionTitle eyebrow="AI STUDY LAB" heading="Your material. More possibilities." note="Upload a resource, then turn it into study tools or ask your tutor." />
    <View style={styles.uploadBox}><Text style={styles.uploadIcon}>＋</Text><Text style={styles.uploadTitle}>Add learning material</Text><Text style={styles.muted}>PDF, Word, PowerPoint, images and scanned notes</Text><Text style={styles.uploadHint}>UPLOAD WILL BE ENABLED WHEN SECURE STORAGE IS CONNECTED</Text></View>
    <Text style={styles.subheading}>CREATE A STUDY RESOURCE</Text>
    {tools.map(tool => <Pressable key={tool.name} style={styles.toolRow} onPress={() => {setQuestion(tool.name);setResponse(false)}}><Text style={styles.toolMark}>{tool.mark}</Text><View style={{flex:1}}><Text style={styles.toolTitle}>{tool.name}</Text><Text style={styles.toolDesc}>{tool.desc}</Text></View><Text style={styles.arrow}>↗</Text></Pressable>)}
    <View style={styles.tutorBox}><Text style={styles.eyebrowLight}>ASK YOUR AI TUTOR</Text><TextInput value={question} onChangeText={v=>{setQuestion(v);setResponse(false)}} placeholder="What would you like to understand?" placeholderTextColor="#9EB1B1" style={styles.questionInput}/><Pressable disabled={!question.trim()} onPress={()=>setResponse(true)} style={[styles.heroButton,!question.trim()&&{opacity:0.5}]}><Text style={styles.heroButtonText}>Ask tutor ↗</Text></Pressable>{response?<Text style={styles.tutorNote}>Demo mode: your question is ready. A secure AI service will be connected before real answers are enabled.</Text>:null}</View>
  </View>;

  const renderLibrary = () => <View><SectionTitle eyebrow="DIGITAL LIBRARY" heading="A home for knowledge." note="Find approved textbooks, teacher notes, worksheets and past exams." />
    {["Textbooks and curriculum","Teacher notes","Worksheets and activities","Past examination papers","Video and presentation lessons"].map((x,i)=><View key={x} style={styles.libraryRow}><View style={styles.libraryNumber}><Text style={styles.libraryNumberText}>0{i+1}</Text></View><Text style={styles.libraryTitle}>{x}</Text><Text style={styles.arrow}>↗</Text></View>)}
    <View style={styles.infoBox}><Text style={styles.infoTitle}>Content you can trust</Text><Text style={styles.muted}>Resources will show whether they are officially approved, teacher-provided or AI-generated supplementary material.</Text></View>
  </View>;

  const renderProgress = () => <View><SectionTitle eyebrow="INSIGHTS & PROGRESS" heading="See how far you have come." note="Useful progress, not just numbers." />
    <View style={styles.progressHero}><Text style={styles.eyebrowLight}>LEARNING MOMENTUM</Text><Text style={styles.bigNumber}>76%</Text><Text style={styles.progressHeroText}>Illustrative topic confidence score</Text><View style={styles.progressTrack}><View style={[styles.progressFill,{width:"76%"}]}/></View></View>
    {["Lessons completed","Practice questions","Study time this week","Topics to revise"].map((x,i)=><View key={x} style={styles.libraryRow}><Text style={styles.libraryTitle}>{x}</Text><Text style={styles.metricValue}>{["12","38","4.2h","03"][i]}</Text></View>)}
    <Text style={styles.demoDisclaimer}>Sample values only. Real progress appears after account, course and assessment services are connected.</Text>
  </View>;

  return <SafeAreaView style={styles.safe}><StatusBar barStyle="dark-content" backgroundColor="#F6F4ED"/><Header/>
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.roleBar}><Text style={styles.roleLabel}>VIEW AS</Text><ScrollView horizontal showsHorizontalScrollIndicator={false}>{roles.map(r=><Pressable key={r} onPress={()=>{setRole(r);setCompleted([]);setTab("Home")}} style={[styles.rolePill,role===r&&styles.rolePillActive]}><Text style={[styles.rolePillText,role===r&&styles.rolePillTextActive]}>{r}</Text></Pressable>)}</ScrollView></View>
      {tab==="Home"?renderHome():tab==="Academy"?renderAcademy():tab==="Study Lab"?renderStudyLab():tab==="Library"?renderLibrary():renderProgress()}
    </ScrollView>
    <View style={styles.tabBar}>{tabs.map(t=><Pressable key={t.label} onPress={()=>setTab(t.label)} style={styles.tabItem}><Text style={[styles.tabGlyph,tab===t.label&&styles.tabActive]}>{t.glyph}</Text><Text style={[styles.tabText,tab===t.label&&styles.tabTextActive]}>{t.label}</Text></Pressable>)}</View>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:"#F6F4ED"},header:{height:66,paddingHorizontal:20,flexDirection:"row",alignItems:"center",justifyContent:"space-between",borderBottomWidth:1,borderBottomColor:"#E4E7DF"},brand:{fontSize:17,fontWeight:"900",letterSpacing:1.4,color:"#173746"},brandLight:{fontWeight:"400",color:"#668D80"},brandDot:{color:"#C6A66B"},headerCaption:{fontSize:7,letterSpacing:1.3,color:"#87968F",marginTop:3},avatar:{width:34,height:34,borderRadius:17,backgroundColor:"#DCE8DC",alignItems:"center",justifyContent:"center"},avatarText:{fontWeight:"700",color:"#315C58"},content:{padding:18,paddingBottom:30},roleBar:{flexDirection:"row",alignItems:"center",gap:10,marginBottom:18},roleLabel:{fontSize:8,letterSpacing:1,color:"#8A9991"},rolePill:{paddingVertical:8,paddingHorizontal:12,borderRadius:20,backgroundColor:"#E9ECE4",marginRight:5},rolePillActive:{backgroundColor:"#173849"},rolePillText:{fontSize:9,color:"#71827B"},rolePillTextActive:{color:"#FFFFFF",fontWeight:"700"},hero:{backgroundColor:"#173849",padding:23,minHeight:245,justifyContent:"center",marginBottom:14},eyebrowLight:{fontSize:8,letterSpacing:1.6,color:"#A6C5B4"},heroTitle:{fontSize:32,lineHeight:36,fontWeight:"700",letterSpacing:-1.4,color:"#F4F1E8",marginTop:17,maxWidth:290},heroText:{fontSize:11,lineHeight:18,color:"#C0CDC5",marginTop:9,maxWidth:290},heroButton:{alignSelf:"flex-start",backgroundColor:"#D7E5D7",paddingVertical:12,paddingHorizontal:15,marginTop:19},heroButtonText:{fontSize:10,fontWeight:"700",color:"#173B49"},heroIndex:{fontSize:7,letterSpacing:1.2,color:"#91B0A2",marginTop:23},metrics:{flexDirection:"row",gap:10,marginBottom:30},metric:{flex:1,backgroundColor:"#FFFFFF",borderWidth:1,borderColor:"#E2E5DC",padding:15},metricLabel:{fontSize:7,letterSpacing:1.1,color:"#8A9A92"},metricValue:{fontSize:27,fontWeight:"700",letterSpacing:-1,color:"#193E4B",marginTop:8},metricNote:{fontSize:8,color:"#929E97",marginTop:2},sectionTitle:{marginTop:12,marginBottom:16},eyebrow:{fontSize:8,letterSpacing:1.5,color:"#77968A"},heading:{fontSize:24,lineHeight:29,fontWeight:"700",letterSpacing:-.8,color:"#173746",marginTop:7},muted:{fontSize:10,lineHeight:17,color:"#82918A",marginTop:6},panel:{backgroundColor:"#FFFFFF",borderWidth:1,borderColor:"#E2E5DC",padding:16,marginBottom:27},progressTrack:{height:5,backgroundColor:"#E8ECE5",overflow:"hidden"},progressFill:{height:5,backgroundColor:"#7CA895"},progressLabel:{fontSize:7,letterSpacing:1,color:"#91A099",marginTop:8,marginBottom:6},task:{flexDirection:"row",alignItems:"center",paddingVertical:13,borderTopWidth:1,borderTopColor:"#EDF0E9",gap:10},check:{width:17,height:17,borderRadius:5,borderWidth:1,borderColor:"#B7C7BD"},checked:{backgroundColor:"#6D9B88",borderColor:"#6D9B88",alignItems:"center",justifyContent:"center"},checkGlyph:{fontSize:11,color:"#FFFFFF"},taskText:{fontSize:10,color:"#506A6C"},taskDone:{textDecorationLine:"line-through",color:"#9AA7A0"},quickGrid:{flexDirection:"row",gap:10},quickCard:{flex:1,backgroundColor:"#FFFFFF",borderWidth:1,borderColor:"#E2E5DC",padding:15,minHeight:118},quickMark:{fontSize:21,color:"#6D9A89"},quickTitle:{fontSize:11,fontWeight:"700",color:"#284D56",marginTop:10},quickDesc:{fontSize:8,color:"#8D9B94",marginTop:4},subjectCard:{flexDirection:"row",alignItems:"center",gap:12,padding:13,backgroundColor:"#FFFFFF",borderWidth:1,borderColor:"#E1E6DE",marginBottom:8},subjectSelected:{borderColor:"#7CA895",backgroundColor:"#FBFCF8"},subjectMark:{width:43,height:43,alignItems:"center",justifyContent:"center"},subjectMarkText:{fontSize:9,fontWeight:"700",color:"#355A58"},subjectName:{fontSize:12,fontWeight:"700",color:"#244954"},subjectDetail:{fontSize:9,color:"#8D9B94",marginTop:4},arrow:{fontSize:16,color:"#7BA18F"},infoBox:{backgroundColor:"#E7EEE5",padding:17,marginTop:12},infoTitle:{fontSize:13,fontWeight:"700",color:"#244A52",marginBottom:5},darkButton:{backgroundColor:"#173849",alignSelf:"flex-start",padding:12,marginTop:13},darkButtonText:{fontSize:9,fontWeight:"700",color:"#FFFFFF"},uploadBox:{borderWidth:1,borderStyle:"dashed",borderColor:"#AFC2B4",backgroundColor:"#E9EFE7",alignItems:"center",padding:22,marginBottom:23},uploadIcon:{fontSize:28,color:"#6D9A89"},uploadTitle:{fontSize:13,fontWeight:"700",color:"#244A52",marginTop:8},uploadHint:{fontSize:6,letterSpacing:.7,color:"#82978C",textAlign:"center",marginTop:12},subheading:{fontSize:8,letterSpacing:1.2,color:"#77968A",marginBottom:8},toolRow:{flexDirection:"row",alignItems:"center",gap:12,padding:14,backgroundColor:"#FFFFFF",borderWidth:1,borderColor:"#E1E6DE",marginBottom:7},toolMark:{width:25,textAlign:"center",fontSize:19,color:"#6D9A89"},toolTitle:{fontSize:10,fontWeight:"700",color:"#284D56"},toolDesc:{fontSize:8,color:"#8D9B94",marginTop:4},tutorBox:{backgroundColor:"#173849",padding:17,marginTop:16},questionInput:{backgroundColor:"#244654",borderWidth:1,borderColor:"#55717A",padding:12,color:"#FFFFFF",fontSize:10,marginTop:12},tutorNote:{fontSize:9,lineHeight:15,color:"#D1DDD5",marginTop:12},libraryRow:{flexDirection:"row",alignItems:"center",paddingVertical:15,borderBottomWidth:1,borderBottomColor:"#E2E7DF"},libraryNumber:{width:34,height:34,backgroundColor:"#E3EBE1",alignItems:"center",justifyContent:"center",marginRight:12},libraryNumberText:{fontSize:9,color:"#719487"},libraryTitle:{flex:1,fontSize:10,fontWeight:"600",color:"#31545B"},progressHero:{backgroundColor:"#173849",padding:21,marginBottom:17},bigNumber:{fontSize:49,fontWeight:"700",color:"#F4F1E8",marginTop:10},progressHeroText:{fontSize:9,color:"#B8C9C1",marginBottom:16},demoDisclaimer:{fontSize:8,lineHeight:15,color:"#8A9991",marginTop:16},tabBar:{height:66,backgroundColor:"#FFFFFF",borderTopWidth:1,borderTopColor:"#E1E6DE",flexDirection:"row",justifyContent:"space-around",alignItems:"center",paddingBottom:4},tabItem:{alignItems:"center",justifyContent:"center",minWidth:55},tabGlyph:{fontSize:17,color:"#9AA9A1"},tabActive:{color:"#315F54"},tabText:{fontSize:7,color:"#9AA9A1",marginTop:4},tabTextActive:{color:"#315F54",fontWeight:"700"}
});
