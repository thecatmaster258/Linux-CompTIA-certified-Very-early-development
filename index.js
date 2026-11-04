//            T = text
console.log("JS Imported Correctly");

var B_test = document.getElementById('test')
B_test.addEventListener('click', (event) =>{
  console.log("test Started");
  window.open("https://catmaster258.kesug.com/")
})

// sidebar
const toggleBtn = document.getElementById('sidebarToggle');
const sidebar = document.getElementById('sidebar');

toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});
// End of sidebar



function changeVisibility(Id){
  let targetId = document.getElementById(Id);
  if(targetId.style.display === "none"){
    targetId.style.display = "";
  } else {
    targetId.style.display = "none";
  }

}

const sortInfo = {

UserGroup_C:() =>{
  console.log("clicked UG_C");
  changeVisibility("UserGroup_C");
},
ReadWrite_C:() =>{
console.log("clicked Reading files");
changeVisibility("ReadWrite_C");
}

}

document.addEventListener('click',(event) =>{
  if (event.target.tagName === 'SPAN'){
    var spanId = event.target.className;
    if(sortInfo[spanId]){
      sortInfo[spanId]();
    }
  }

})

function AppendTable(tableID,T1,T2,T3){
let table = document.querySelector(`#${tableID} tbody`);
let newRow = document.createElement("tr");

let data1 = document.createElement("td");
data1.innerHTML = formatColors(T1);
let data2 = document.createElement("td");
data2.innerHTML = formatColors(T2);
let data3 = document.createElement("td");
data3.innerHTML = formatColors(T3);

newRow.appendChild(data1);
newRow.appendChild(data2);
newRow.appendChild(data3);
table.append(newRow);

}
function AppendInfo(tableID,T1,T2,){
let table = document.querySelector(`#${tableID} tbody`);
let newRow = document.createElement("tr");

let data1 = document.createElement("td");
data1.innerHTML = formatColors(T1);
let data2 = document.createElement("td");
data2.innerHTML = formatColors(T2);

newRow.appendChild(data1);
newRow.appendChild(data2);

table.append(newRow);

}
function formatColors(text) {
  if (!text) return "";
  
  return text
    .replaceAll("<r>", '<span id="red">')
    .replaceAll("</r>", "</span>")
    .replaceAll("<o>", '<span id="orange">')
    .replaceAll("</o>", "</span>")    
    .replaceAll("<p>", '<span id="purple">')
    .replaceAll("</p>", "</span>")
    .replaceAll("<g>", '<span id="green">')
    .replaceAll("</g>", "</span>")
    .replaceAll("<y>", '<span id="yellow">')
    .replaceAll("</y>", "</span>")
    .replaceAll("<gd>",'<span id="gold"> ')
    .replaceAll("</gd>",'</span> ')
    .replaceAll("<b>",'<span id="brown"> ')
    .replaceAll("</b>",'</span> ')
    .replaceAll("<B>",'<span id="blue"> ')
    .replaceAll("</B>",'</span> ')


}
// Comming Soon




// Lesson 1-1 Study Sheet

AppendTable("t_1-1SS","#","Command","Description");
AppendTable("t_1-1SS","1","<b>ls</b> {<r>Directory</r>}","<o>With dir argument</o> shows file in specified Dir<br><o>Without directory argument</o> shows files in current Dir<br><p>-l</p> Lists a lot of info including chmod perms, user IDs<br><p>-a</p> Lists all files including .hidden");
AppendTable("t_1-1SS","2","<g>touch</g>","<o>If the file exists</o> Resets last modified<br><o>If the file doesnt exist</o> Makes the file and updates modified timestamp");
AppendTable("t_1-1SS","3","<b>cd</b> {<r>Directory</r>}","<o>With Directory argument</o> Changes your current Directory to specified Dir<br><o>Without Directory Argument</o> Changes your directory to your home Dir");
AppendTable("t_1-1SS","4","<b>cd</b> ~","Moves your directory to your home Dir");
AppendTable("t_1-1SS","5","<g>cat</g> {<r>file</r>}","Displays file content, symbols >> can append to a file");
AppendTable("t_1-1SS","6","<b>less</b> {<r>file</r>}","Views last 10 lines of a file<br>Text base linux can scroll up");
AppendTable("t_1-1SS","7","<b>tree</b> {<r>Directory</r>}","<o>With directory argument</o> Shows files in a tree format from the specified Dir<br><o>Without directory argument</o> Shows files in a tree format from your current Dir");
AppendTable("t_1-1SS","8","<b>shutdown</b> <p>-r</p> now","Turns off and restarts the computer");
AppendTable("t_1-1SS","9","<b>whoami</b>","Prints who you are logged in as");
AppendTable("t_1-1SS","10","<b>pwd</b>","Prints Working directory  /current path");
AppendTable("t_1-1SS","11","<g>clear</g>","Clears the Terminal / clears on screen commands");
AppendTable("t_1-1SS","12","<b>history</b>","File with command history");
AppendTable("t_1-1SS","13","<g>!number</g> {<r>number</r>}","Repeats command num in history");
AppendTable("t_1-1SS","14","<b>man</b> {<r>command</r>}","Shows Manual for that command");
AppendTable("t_1-1SS","15","<b>whatis</b> {<r>command</r>}", "briefly explains what a command or thing does");
AppendTable("t_1-1SS","16","<g>~</g>","delta, moves specified file path to your home Dir");
AppendTable("t_1-1SS","17","<g>.</g>","Represents the directory you are in");
AppendTable("t_1-1SS","18","<g>..</g>","Represents/moves path to the previous Dir<br>/home/user  home would be previous");
AppendTable("t_1-1SS","19","<g>q or ctrl+c</g>","Quits or Cancels current process");

// Lesson 1-2 Commands

AppendTable("t_1-2C","#","Command","Description");
AppendTable("t_1-2C","1","<g>vim</g> {<r>filename</r>}","Powerful text editor, has modes, visual,insert,command");
AppendTable("t_1-2C","2","<g>nano</g> {<r>filename</r>}","Normal text editor, doesnt have multiple modes");
AppendTable("t_1-2C","3","<g>su</g> root","Changes your user as root, superuser");
AppendTable("t_1-2C","4","<g>su</g>","<o>With user argument</o> Logs you in as that user if you know their <br>ㅤㅤㅤㅤㅤㅤㅤㅤ password<br><o>Without user argument</o> logs you in as root, superuser");
AppendTable("t_1-2C","5","<g>su</g> - root","changes your user to root, but doesnt load your user environment");
AppendTable("t_1-2C","6","<g>su</g> -","Same as su - root, but lets you target it to others");
AppendTable("t_1-2C","7","<b>exit</b>","After su, loges you back in as yourself, exits");
AppendTable("t_1-2C","8","<g>sudo</g> {<r>command</r>}","Lets you execute a single command with elevated permissions<br> as root if permission is allowed");

// Lesson 1-2 Terms

AppendInfo("t_1-2_TERMS","Terms/Concepts","Description");
AppendInfo("t_1-2_TERMS","<B>FHS</B>","File System Hiarchy,File Hiarchy System, where Dir are located");
AppendInfo("t_1-2_TERMS","<B>Standard User<B>","An Account suited for a normal user");
AppendInfo("t_1-2_TERMS","<B>Root User</B>","admin user, user ID 0, elevated perms, can do basically anything");
AppendInfo("t_1-2_TERMS","Sudoers file","config file that specifies who can use sudo superuser");
AppendInfo("t_1-2_TERMS","/home/<r>$username</r>","The home of a standard user");
AppendInfo("t_1-2_TERMS","/etc","Directory holding most config files");
AppendInfo("t_1-2_TERMS","/var/log","Dir holding log files");

// Lesson 2-1 Commands

AppendTable("t_2-1C","#","Command","Description");
AppendTable("t_2-1C","1","<b>tail</b> {<r>filename</r>}","displays last 10 lines of a file<br><p>-n</p> {<r>number</r>} displays the last specified amount of lines");
AppendTable("t_2-1C","2","<g>useradd</g> {<r>options</r>} {<r>username</r>}","adds a user<br><p>-c</p> {<r>comment</r>} adds a user comment<br><p>-e</p> {<r>date</r>} adds expiration date to user<br><p>-m</p> {<r>directory</r>} adds home directory<br><p>-s</p> {<r>shell</r>} lets you specify the users shell<br><p>-u</p> {<r>UID</r>} Sets users ID to specified<br><p>-D</p> Display default settings");
AppendTable("t_2-1C","3","<g>adduser</g> {<r>username</r>}","Interactive version of useradd, Simple");
AppendTable("t_2-1C","4","<g>passwd</g> {<r>username</r>}","<o>Without username Argument</o> Lets you change your password<br><p>--expire</p> {<r>username</r>} Immediately expires a users password<br><p>-x</p> {<r>number</r>} sets the max number of days the password will remain valid<br><p>-n</p> {<r>number</r>} sets min number of days a password will remain valid<br><p>w</p> {<r>number</r>} Num of days before user with expired passwd receives a warning<br><p>-S</p> Displays users passwd status ");
AppendTable("t_2-1C","5","<b>getent</b> passwd","gets entries from administrative databases, from passwd database");
AppendTable("t_2-1C","6","<g>usermod</g> {<r>options</r>} {<r>option arguments</r>} {<r>username</r>}","Modify existing user account<br><p>-c</p> {<r>comment</r>} Adds a user comment<br><p>-e</p> {<r>date</r>} Adds an expiration date on an account");
AppendTable("t_2-1C","7", "<g>userdel</g> {<r>username</r>}", "deleats a users account, but not their home Dir<br><p>-r</p> Deleats user and users Home directory");
AppendTable("t_2-1C","8","<g>deluser</g> {<r>username</r>}"," Interactive userdel<br> can remove all files owned by user<br>Backup files<br>Remove users home dir");
AppendTable("t_2-1C","9","<b>chage</b> <p>-l</p> {<r>username</r>}","Shows info about a users password and account status<br>passwd: last changed,expires,inactivity<br>Account Expires, Min/Max till passwd change how long till passwd change warning");
AppendTable("t_2-1C","10","<b>echo</b> <r>$</r>","displays application exit code for the previous command<br>0 = the command ran successfully, any other number= error");

// Lesson 2-1 Terms

AppendInfo("t_2-1_TERMS","Terms/Concepts","Description");
AppendInfo("t_2-1_TERMS","/etc/passwd","file holding usernames, IDs and more");
AppendInfo("t_2-1_TERMS","/etc/shadow","File holding hashed passwords of accounts<br>Each password hash is different");

// Lesson 2-2 Study sheet

AppendTable("t_2-2C","#","Command","Description");
AppendTable("t_2-2C","1","<g>groupadd</g> {<r>groupname</r>}","Creates a group");
AppendTable("t_2-2C","2","<g>sudo</g> !!","Runs the previous command as root superuser" );
AppendTable("t_2-2C","3","<g>groupmod</g> {<r>options</r>} {<r>option arguments</r>} {<r>groupname</r>}","Modifies a group<br><p>-n</p> {<r>new-name</r>} Changes group name<br><p>-g</p> {<r>new-GID</r>} Changes groups ID ");
AppendTable("t_2-2C","4", "<g>groupdel</g> {<r>groupname</r>}","Deletes a group");
AppendTable("t_2-2C","5","<b>groups</b> {<r>username</r>} ","<o>With user argument</o> says what groups that user is in<br><o>Without username argument</o> Displays everyone and what groups they are in")
AppendTable("t_2-2C","6","<g>usermod</g> {<r>options</r>} {<r>option arguments</r>} {<r>username</r>}","Modifies an existing account<br><p>-a</p> Appends, adds to user<br><p>-g</p> {<r>groupname</r>} changes users primary group, maingroup<br><p>-G</p> {<r>groupname</r>} Adds user to a group as supplementary<br>But removes him from all other supplementary groups<br><p>-aG</p> {<r>groupname</r>} adds user to group, as supplementary");
AppendTable("t_2-2C","7","<b>ps</b>","Displays info about currently running processes<br><p>-u</p> {<r>username</r>} Shows processes a user is using");
AppendTable("t_2-2C","8","<g>killall</g> {<r>PID</r>}","kills/ends a process<br><p>-u</p> Kills a user process");

// Lesson 2-2 Terms

AppendInfo("t_2-2_TERMS","Term/concept","Description");
AppendInfo("t_2-2_TERMS","/etc/group","A file that shows who is in what groups");
AppendInfo("t_2-2_TERMS","#!/bin/bash","Used in the beginning of a Nash script<br>Tells the OS to use bash to interpret the script<br>Must be the first line");
AppendInfo("t_2-2_TERMS","#","Begins a comment, user note<br>Bash ignores everything past a # on the same line");

// Lesson 2-3 Study Sheet
AppendTable("t_2-3SS","#","Command","Description");
AppendTable("t_2-3SS","1","<b>echo</b> ${<r>shell</r> or <r>environment variable</r>}","<r>HOSTNAME</r>: Displays systems Hostname<br><r>SHELL</r>: Displays the shell you are using<br><r>HOME</r>: Displays users home Dir<br><r>PATH</r>:Displays files where bash looks for commands<br><r>USER</r>:Displays who you are logged in as<br><r>HISTSIZE</r>: Max num of commands kept in current shell hist list<br><r>HISTFILESIZE</r>: Max num of lines saved in history<br><r>HISTCONTROL</r>: Set rules on what commands gets saved in history");
AppendTable("t_2-3SS","2",'{<r>Variable_name</r>}="{<y>value</y>}"',"Makes a variable thats equal to value");
AppendTable("t_2-3SS","3",'<b>echo</b> "${<r>variable_name</r>}"',"Displays what the Variable is equal to");
AppendTable("t_2-3SS","4","<b>locale</b>","Shows current language and regional formating");
AppendTable("t_2-3SS","5",'<g>alias</g><br>{<r>alias_name</r>}="<y>command</y>" ',"Creates a command shortcut,<br>alias ll='ls -alf' running ll would run ls -alf ");
AppendTable("t_2-3SS","6","{<r>alias_name</r>}","Runs your alias command shortcut");
AppendTable("t_2-3SS","7","<g>unalias</g> {<r>alias_name</r>}","Removes a custom alias command");
AppendTable("t_2-3SS","8","<g>chage</g> {<r>options</r>} {<r>username</r>}","Changes a users passwd ageing settings<br><p>-l</p> lists current passwd age settings<br><p>-M</p> {<r>days</r>} Changes Max num of days till passwd expires<br><p>-m</p> {<r>days</r>} Changes Min num of days till passwd expires<br><p>-W</p> {<r>days</r>} sets num of days till expired passwd gets a warning<br><p>-E</p> {<r>date</r>} Sets an account expiration date   ");
AppendTable("t_2-3SS","9","<g>passwd</g> {<r>options</r>} {<r>username</r>}","Changes users passwd<br><p>-d</p> Deleats a users passwd<br><p>-e</p> immediately expires a users passwd<br><p>-l</p> locks passwd<br><p>-u</p> unlocks previously locked passwd");

// Lesson 2-3 TERMS
AppendInfo("t_2-3_TERMS","Term/Concept","Description");
AppendInfo("t_2-3_TERMS","<B>Standerd user</B> account","an account for every day tasks with limited perms");
AppendInfo("t_2-3_TERMS","System/<br><B>service account</B>","n account to run Services");
AppendInfo("t_2-3_TERMS","<B>root user</B> account","The administrator account UID 0");
AppendInfo("t_2-3_TERMS","<B>BASH</B>","Born Again Shell, common linux command line shell");
AppendInfo("t_2-3_TERMS","special prompt codes");
AppendInfo("t_2-3_TERMS","login shell","A shell started as a login session;reads login startup files");
AppendInfo("t_2-3_TERMS","interactive shell","A shell where a user enters a commmand as a prompt");
AppendInfo("t_2-3_TERMS","profile configuration file","Login shell settings<br>/etc/profile - System-wide.<br>~/.profile - User-specific, when selected by the shell");
AppendInfo("t_2-3_TERMS","bashrc configuration file","Interactive bash settings, such as aliases and prompts<br>/etc/bashrc or /etc/bash.bashrc - System-wide<br>~/.bashrc - User-specific");
AppendInfo("t_2-3_TERMS","/etc/skel","Template files copied into newly created home Dir");
AppendInfo("t_2-3_TERMS","/etc/locale.conf","System-wide language and regional settings on ditributions that use it");
AppendInfo("t_2-3_TERMS","<B>PAM</B>","Pluggable Authentication Modules - handles much of the<br>authentication process and may enforce password rules");
AppendInfo("t_2-3_TERMS","/etc/login.defs","Default account settings, including password ageing and UID/GID ranges");

// 2-4 Study Sheet
AppendInfo("t_2-4SS","Term/Concept","Description");
AppendInfo("t_2-4SS","sudo -l","Lists all the commands you are allowed to run as sudo");
AppendInfo("t_2-4SS","/etc/sudoers","Main file defining sudo and who can use it/what they can run");
AppendInfo("t_2-4SS","/etc/sudoers.d","Dir for seprate sudo rules in a different file<br>differemt file to prevent the entire sudo command from breaking");
AppendInfo("t_2-4SS","wheel group","Sudo for red hat linux");
AppendInfo("t_2-4SS","visudo","Visual Sudo, edits sudo commands, But checks<br> for errors before saving");
AppendInfo("t_2-4SS","sudoedit","lets a authorized used to edit a protected file ");

// 3-1 Commands
AppendInfo("t_3-1C","Term/Concept","Description");
AppendInfo("t_3-1C","<g>chmod</g> {<r>absolute</r>} {<r>filename</r>}","changes perms of a file/dir in number format<br>read=4 write=2 execute=1, any combination of the numbers will apply thoes perms<br>the first number is the owner of the file, second is the group that owns it, than others, 777 giveseveryone perms");
AppendInfo("t_3-1C","<g>chmod</g> u={<r>access</r>}, g={<r>access</r>}<br>o={<r>access</r>} {<r>filename</r>}","Long version of chmod, u=owner/user g=group o=other<br>to perms are set with rwx, so g=r-x Will give that group read and execute perms");
AppendInfo("t_3-1C","umask","Changes the default permissions on all newly created files  <br><pu>-S</pu> Displays its effect in Symbolic form ");
AppendInfo("t_3-1C","chown {<r>newuser</r>}:{<r>newgroup</r>}<br>{<r>filename</r>}","Changes who, user/group owns a file/dir");
AppendInfo("t_3-1C","chgrp {<r>groupname</r>} {<r>filename</r>}","Change Group, it specificly changes what group owns a file/dir");
AppendInfo("t_3-1C","lsattr {<r>filename</r>}","Displays FileSystemAttribute");
AppendInfo("t_3-1C","chattr {<r>attribute</r>} {<r>filename</r>}","Changes a files attrubute  <br>+ or - Plus means add Attr Minus Means subtract Attr<br>+i = read only, immuntible");

// 3-1 TERMS
AppendInfo('t_3-1_TERMS',"Terms/Concepts","Description");
AppendInfo('t_3-1_TERMS',"Absolute mode","chmod specify perms with numbers EX 775 4=read 2=write 1=execute");
AppendInfo('t_3-1_TERMS',"Symbolic Mode","chmod specify perms with characters u=rwx g=r-x o=r-x");
AppendInfo('t_3-1_TERMS',"Least Privilege","Giving users/processes only the access nedded for their tasks");
AppendInfo('t_3-1_TERMS',"Access Identities","user the owner   <br>group users in the group that owns the file   <br>others everyone else   ");
AppendInfo('t_3-1_TERMS',"Permission Levels","read: view a file  <br>write: write/type to a file   <br>execute: run a file as a script ");

// 3-2 skipped


// 3-3 Study Sheet
AppendInfo('t_3-3SS',"Terms/Cnocepts","Description");
AppendInfo('t_3-3SS',"getfacl {<r>filename</r>}","Gets the Files Access Control List");
AppendInfo('t_3-3SS',"setfacl {<p>option</p> & ACL entry}<br>{filename or Directory name}<br><br>ACL entries, doesnt accept 777 number perms<br>u:username:r-x<br>g:groupname:--x","adds/removes acl entries on a file/dir<br><pu>-R</pu> applies to all in a file/dir. recursivly <br><pu>-m</pu> Modify acl <br><pu>-x</pu> removes acl <br><pu>-b</pu> Removes all acl from a file");

// 3-3 Terms
AppendInfo('t_3-3_TERMS',"Terms/Cnocepts","Description");
AppendInfo('t_3-3_TERMS',"Access Control List","Specifies who specificly can rwx a file,<br>user/group specific");

// 4-1 Study Sheet
AppendInfo('t_4-1SS',"Command","Description");
AppendInfo('t_4-1SS',"ls /","This Command is so simple I wont even explane it");
AppendInfo('t_4-1SS',"stat {filename}","Displays detailed info about a file<br>size,perms,TimeStamp,inode num");
AppendInfo('t_4-1SS',"file","Prints file type");
AppendInfo('t_4-1SS',"ln {options {existing target} {new link name}","By default it hard links a file, doesnt break if linked file is removed<br><pu>-s</pu> soft links a file EX shortcut, link breaks if linked file is removed");
AppendInfo('t_4-1SS',"find","searches files/Dir for matching name,<br>Wildcards should be enclosed in quotes");
AppendInfo('t_4-1SS',"which","Shows path to command that was executed");
AppendInfo('t_4-1SS',"wc","Word Count, EX word,line,FileName<br><pu>-l</pu> Only prints the lines<br><pu>-w</pu> Only prints word count");
AppendInfo('t_4-1SS',"sort","Prints a file line by line thats sorted by the first char from A-Z 1-9<br><pu>-n</pu> Numeric value, sorts by the entire num instead of the first character<br><pu>-r</pu> Prints in Reverse order Z-A 9-1");
AppendInfo('t_4-1SS',"cut","<r>Come back to<br>NEED MORE INFO</r>");
AppendInfo('t_4-1SS',"diff <pu>-u</pu> {file1} {file2}","Compares 2 files and displays the difference<br><pu>-u</pu> User friendly, Pls just use it");
AppendInfo('t_4-1SS',"uniq","By default it prints each line of a file and removes unique characters if they exist on the same line<br><pu>-c</pu> Shows how many times something exists");

AppendInfo('t_4-1_TERMS',"Term/Concept","Description");
AppendInfo('t_4-1_TERMS',"path","location of a file separated by /");
AppendInfo('t_4-1_TERMS',"absolute path","Compleat path starting from root /  EX highest");
AppendInfo('t_4-1_TERMS',"realitive path","Path starting from your current Dir");
AppendInfo('t_4-1_TERMS',"inode","A fileSystem node that stores info about a file");
AppendInfo('t_4-1_TERMS',"hard link","another filename that refures to the same inode<br>if original is removed the file still has its contents");
AppendInfo('t_4-1_TERMS',"symbolic link","Shortcut<br>A separate file that points to another file or Dir<br>Link can stop working if orignal is removed ");

// 4-2 Study Sheet
AppendInfo('t_4-2SS',"Command","Description");
AppendInfo('t_4-2SS',"pwd","Prints Working Directory");
AppendInfo('t_4-2SS',"tree","Displays Files/Dir in a tree like format <br><pu>-a</pu> Includes hidden files/Dir <br><pu>-d</pu> Displays only Directories <br><pu>-s</pu> Includes file size <br><pu>-D</pu> Includes modification dates");
AppendInfo('t_4-2SS',"ls -d */","Lists only Directories");
AppendInfo('t_4-2SS',"mkdir","Make a new Directory");
AppendInfo('t_4-2SS',"cp","Copies a file to another location");
AppendInfo('t_4-2SS',"mv","Moves a file, Or renames it");
AppendInfo('t_4-2SS',"rmdir","Removes an empty Directory");
AppendInfo('t_4-2SS',"rm","Removes a file");
AppendInfo('t_4-2SS',"rm -r",", Recursive, Removes a Directory and Everything inside it");
AppendInfo('t_4-2SS',"less","Can scroll through the contents of a file");
AppendInfo('t_4-2SS',"head","Lists the first 10 lines of a file <br><pu>-n</pu> {number} prints first specified ammount of a file ");
AppendInfo('t_4-2SS',"tail","Lists the last 10 lines of a file <br><pu>-n</pu> {number} prints last specfied ammount");
AppendInfo('t_4-2SS',"grep","Shows every line with specified contents <br><pu>-i</pu> Ignores upercase/lowercase diference");
AppendInfo('t_4-2SS',"{command} | {second command}","Pipe | Take the output of the first command and putit into the second command");
AppendInfo('t_4-2SS',"{command} &","Run the command in the background");
AppendInfo('t_4-2SS',"{command} ;","Run commands in sequence, in order");
AppendInfo('t_4-2SS',"{command} && {second command}","Only runs second command if first succeeds ");
AppendInfo('t_4-2SS',"{command} || {second command}","Only runs second command if first fails");
AppendInfo('t_4-2SS',"{command} | tee {output-file}","run a command and send the output to a file, AND the screen <br><pu>-a</pu> appends the contents to the end of the file");

// 4-2 Terms
AppendInfo('t_4-2_TERMS',"Term/Concept","Description");
AppendInfo('t_4-2_TERMS',"Standerd Input","info that a command reads, often from the keyboard, a file, or a pipe ");
AppendInfo('t_4-2_TERMS',"Standerd Output","A commands normal result, usually appears in the terminal");
AppendInfo('t_4-2_TERMS',"Standerd Error","Carries error messages, usually appears in the terminal");
AppendInfo('t_4-2_TERMS',"Redirection",'carries where a command reads input or sends output <br><pu><</pu> readsinput from a file <br><pu>></pu> Wries output to a file, replacing its contents <br><pu>>></pu> Appends contents to the end of a file <br><pu>2></pu> Writes errors to a file replacing its contents <br><pu>2>></pu> Appends errors to the end of a file');


    // 5 is MISSING


// 6-1 Study Sheet
AppendInfo('t_6-1SS',"Command","Description");
AppendInfo('t_6-1SS',"dpkg","A low level for ubuntu debian package <br><pu>-i</pu> {package-name} installs package file <br><pu>-r</pu> {package-name} removes a package but keeps system config <br><pu>-l</pu> lists package records/status, indicates installed <br><pu>-s</pu> {package-name} displays pacoage status & details");
AppendInfo('t_6-1SS',"apt {subcommand} {package-name}","Manages packages using repositories and dependencies <br><pu>-y</pu> Automaticly accepts prompts");
AppendInfo('t_6-1SS',"apt install","Installs ot upgrades specified package and required dependicies");
AppendInfo('t_6-1SS',"apt remove","Removes package while normally keeping is system config files");
AppendInfo('t_6-1SS',"apt show","Displays package info");
AppendInfo('t_6-1SS',"apt list <pu>--installed</pu>","Displays installed packages and their version");
AppendInfo('t_6-1SS',"apt update","Refreshes package index from configured files, does not upgrade software");
AppendInfo('t_6-1SS',"apt upgrade","installs available updates for all packes on system ");
AppendInfo('t_6-1SS',"apt autoremove","Removes autmoaticly installed dependicies that are no loger needed");
AppendInfo('t_6-1SS',"apt clean","deleats cached packages downloads without unistalling programs");
AppendInfo('t_6-1SS',"update-alternatives","Manages regestured programs choices and defaults");

// 6-1 Terms
AppendInfo('t_6-1_TERMS',"Term/Concept","Description");
AppendInfo('t_6-1_TERMS',"Distribution Families","Red hat Debian are two major Linux Distribution families. They use different package formats and management tools");
AppendInfo('t_6-1_TERMS',"Package Manager","Software for instaling, upgrading, tracking & removing packages <br> Low-level:  works directly with packages, doesnt retrieve missing dependicies <br>Uses repositories and resolves dependicies, APT DNF YUM");
AppendInfo('t_6-1_TERMS',"Software Package","A bundle of program files and info version & dependicy requirmens");
AppendInfo('t_6-1_TERMS',"Repository","a source of software packages and info");
AppendInfo('t_6-1_TERMS',"Dependency","Another package or library that a software needs to function");


// 6-2 Study Sheet
AppendInfo('t_6-2SS',"Command","Description");
AppendInfo('t_6-2SS',"apt search","Searches package name and description,<br>Known as apt");
AppendInfo('t_6-2SS',"w3m","Opens website in text base terminal");
AppendInfo('t_6-2SS',"curl","Fetches contents of a URL <br><pu>--progress-bar</pu> Displays progress bar <br><pu>-o</pu> {filename} Saves output to a file <br><pu>--verbose</pu> displays connection and   <br><pu>-I</pu> Requests to retrieve headers without response body");
AppendInfo('t_6-2SS',"docker run {option} ubuntu bash","Creates/runs an ubuntu container run bash <br><pu>-it</pu> provides interactive terminal <br><pu>--rm</pu> removes container when exits");
AppendInfo('t_6-2SS',"snap","mangaes snap packages <br>snap run {app-command}: runs snap application  <br> sudo snap install {package}: installs snap <br>sudo snap remove {package}: Removes snap");
AppendInfo('t_6-2SS',"snap list","Lists snap packages");

// 6-2 Terms
AppendInfo('t_6-2_TERMS',"Term/Concept","Description");
AppendInfo('t_6-2_TERMS',"Local Repository","Package on computer");
AppendInfo('t_6-2_TERMS',"Internal/Central Repository","Package Source hosted and saved within an organization");
AppendInfo('t_6-2_TERMS',"Vendor/Internet Repository","online package source maintained by a distrobution, software, vendor");


  //  7 is MISSING

// 8-1 Study Sheet
AppendInfo('t_8-1SS',"Command","Description");
AppendInfo('t_8-1SS',"lscpu","list cpu<br>Lists CPU architecture and config, including cores and threds   ");
AppendInfo('t_8-1SS',"sudo hwinfo"," Hardware info <br>Displays detailed info about detected software <br><pu>--short</pu>nsunnary output <pu>--cpu</pu> Proccors <pu>--netcard</pu> network adaptors <pu>--storage-ctrl</pu> Storage controllers <pu>--block</pu> Block devices, disks, partitions, etc <pu>--usb</pu> USB devices");
AppendInfo('t_8-1SS',"lspci","list pci devices, such as graphics & network adaptors <br><pu>-tv</pu> Displays device hierarchy as a tree with additional detail");
AppendInfo('t_8-1SS',"lsusb","list USB devices <br><pu>tv</pu> Displays the device hierarchy as a tree with additional detail");
AppendInfo('t_8-1SS',"sudo lshw","list hardware<br>Displays detailed hardware inventory <br><pu>-short</pu> Compact summary");
AppendInfo('t_8-1SS',"udevadm monitor","displays device events as they occur");
AppendInfo('t_8-1SS',"lscpu","Summary of cpu architecture and config <br><pu>-e</pu> Exended table");
AppendInfo('t_8-1SS',"lsmem","Lists memory ranges, sizes, and online/offline status");
AppendInfo('t_8-1SS',"free","Summerise ram and swap usage <br><pu>-h</pu> Human readable formats");
AppendInfo('t_8-1SS',"vmstat","Report memory swap usage proccess disk i/o and cpu activity");
AppendInfo('t_8-1SS',"watch","repeats command every default 2 seconds");

// 8-1 Terms
AppendInfo('t_8-1_TERMS',"Term/Concept","Description");
AppendInfo('t_8-1_TERMS',"Architecture","The processor instruction-set design that effects which Operating systems and software can run");
AppendInfo('t_8-1_TERMS',"/dev","Directory containing special device files and linkes used to access hardware and virtual devices");
AppendInfo('t_8-1_TERMS',"/proc","Virtual filesystem providing information about the running kernel, system resources and processes");

// 8-2 Study Sheet
AppendInfo('t_8-2SS',"Command","Description");
AppendInfo('t_8-2SS',"pgrep","find proccess id, maching proccess name pattern <br><pu>-l</pu> Proccess name / displays");
AppendInfo('t_8-2SS',"pidof","displays the procces ID of a named program");
AppendInfo('t_8-2SS',"ps"," proccesses <br><pu>-e</pu>All proccess <br><pu>aux</pu> Details for all users");
AppendInfo('t_8-2SS',"top","running oriccess and resource usage");
AppendInfo('t_8-2SS',"htop","interactive version of top");
AppendInfo('t_8-2SS',"atop","interactive version of top");
AppendInfo('t_8-2SS',"lsof","Lists open files and proccess using them <br><pu>-u</pu> {user} Opened by user");
AppendInfo('t_8-2SS',"system-analyze blame","How long it took for startup files to load durring boot");
AppendInfo('t_8-2SS'," sar {delay} {count}","CPU activity at specified interval and ammount of times");
AppendInfo('t_8-2SS',"uptime","How long the system has been running,login session and load average");
AppendInfo('t_8-2SS',"mpstat {delay} {count}","reporting CPU usage at the interval and ammount");
AppendInfo('t_8-2SS',"pidstat","Resources usage for indivisual proccess at interval and ammount");
AppendInfo('t_8-2SS',"kill","sends signal to a proccess by its Pid <br>-15 Asks it to end and clean up proccess <br>-9 Forces it to end, doesnt clean up stuff");
AppendInfo('t_8-2SS',"killall","requests terminate to proccess ");
AppendInfo('t_8-2SS',"pkill","send kill to all who have pattern<br>Kill a firefox it kills everyones firefox");

// 8-2 Terms
AppendInfo('t_8-2_TERMS',"Term/Concept","Description");
AppendInfo('t_8-2_TERMS',"Virtual Filesystem","Presents information through files and Directories without storing it as ordinary disk files such as /proc");
AppendInfo('t_8-2_TERMS',"Signal","A notification sent to a process to request action, such as stopping or termination");
AppendInfo('t_8-2_TERMS',"Nice","Starts a command with a ajusted CPU scheduleing preference, 0 is the deafault, negitive numbers get a higher preference, positive numbers get lower preference  ");
AppendInfo('t_8-2_TERMS',"Renice","Changes the CPU scheduling preference of an already running process");



