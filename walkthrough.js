// Add a line-by-line explanation to each lesson.
function explainLine(line){
 const s=line.trim();
 if(!s)return '';
 if(s.startsWith('#'))return 'This comment explains the code. Python ignores it when running the program.';
 if(s.startsWith('from '))return 'Import a specific name from a module so it can be used below.';
 if(s.startsWith('import '))return 'Load a module so its tools are available in this program.';
 if(s.startsWith('async def '))return 'Define a coroutine that can pause at an await expression.';
 if(s.startsWith('def '))return 'Define a function. The indented lines form its body, which runs when the function is called.';
 if(s.startsWith('class '))return 'Define a class, a blueprint for creating objects.';
 if(s.startsWith('@'))return 'Apply this decorator to the definition immediately below.';
 if(s.startsWith('elif '))return 'Test another condition if the earlier conditions were false.';
 if(s.startsWith('else:'))return 'Run this block when the earlier conditions were false.';
 if(s.startsWith('if '))return 'Evaluate the condition. Run the indented block only when it is true.';
 if(s.startsWith('for '))return 'Take each item in turn and run the indented block for it.';
 if(s.startsWith('while '))return 'Repeat the indented block while the condition remains true.';
 if(s.startsWith('try:'))return 'Attempt the indented code and handle an expected exception below.';
 if(s.startsWith('except '))return 'Handle an exception of the named type raised in the try block.';
 if(s.startsWith('finally:'))return 'Run this cleanup block after the try block, even if an exception occurs.';
 if(s.startsWith('with '))return 'Enter a context manager. Its cleanup runs when the indented block finishes.';
 if(s.startsWith('return'))return 'Finish the function and send the expression after return back to the caller.';
 if(s.startsWith('yield'))return 'Provide a value to the caller and pause the generator until its next iteration.';
 if(s.startsWith('raise '))return 'Signal an exception with the given error type and message.';
 if(s.startsWith('assert '))return 'Check that the condition is true. A false condition raises AssertionError.';
 if(s==='continue')return 'Skip the remaining statements in this loop iteration.';
 if(s==='break')return 'Exit the nearest loop.';
 if(s.startsWith('print('))return 'Evaluate the expression inside print() and display its result.';
 if(s.includes(' += ')||s.includes(' -= '))return 'Update the value on the left using the operation and value on the right.';
 if(s.includes(' = '))return 'Evaluate the expression on the right and assign the result to the name or target on the left.';
 if(s.startsWith('await '))return 'Pause this coroutine until the awaited operation finishes.';
 return 'Evaluate this expression or call. Indentation determines which block it belongs to.';
}
const originalLesson=lesson;
lesson=function(i,j){
 let html=originalLesson(i,j);
 const l=modules[i]?.lessons[j];
 if(!l)return html;
 const steps=l[2].split('\n').filter(x=>x.trim()).map(line=>`<li><code>${esc(line.trim())}</code><span>${esc(explainLine(line))}</span></li>`).join('');
 const walkthrough=`<details class="walkthrough" open><summary>Walk through the example with Pico</summary><ol>${steps}</ol></details>`;
 html=html.replace('<button class="secondary" data-practice=',walkthrough+'<button class="secondary" data-practice=');
 html=html.replace('<div class="avatar">P</div><h3>Pico’s tip</h3>','<div class="mentor-art">'+art+'</div><h3>Pico’s tip</h3>');
 return html;
};
if(location.hash.startsWith('#lesson/'))render();

