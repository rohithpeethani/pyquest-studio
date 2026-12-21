const challenges=[
{title:"Temperature converter",task:"Write solve(c) to return Fahrenheit from Celsius. Use c * 9 / 5 + 32.",starter:"def solve(c):\n    # Return Fahrenheit\n    pass",cases:[[0],[100],[-40]],expected:[32,212,-40]},
{title:"Grade finder",task:"Write solve(score) to return 'pass' for scores of 50 or more, and 'retry' otherwise.",starter:"def solve(score):\n    pass",cases:[[49],[50],[92]],expected:["retry","pass","pass"]},
{title:"Sum of a list",task:"Write solve(values) to return the sum of the numbers in a list. An empty list has sum zero.",starter:"def solve(values):\n    pass",cases:[[[1,2,3]],[[]],[[-2,5]]],expected:[6,0,3]},
{title:"Count vowels",task:"Write solve(text) to count English vowels a, e, i, o, u, ignoring case.",starter:"def solve(text):\n    pass",cases:[["Hello"],["PYTHON"],["Audio"]],expected:[2,1,4]},
{title:"Safe division",task:"Write solve(a, b) to return a divided by b. Return None when b is zero.",starter:"def solve(a, b):\n    pass",cases:[[6,2],[3,0],[-4,2]],expected:[3,null,-2]},
{title:"Word lengths",task:"Write solve(words) to return a list containing the length of each word.",starter:"def solve(words):\n    pass",cases:[[["cat","owl"]],[[]],[["","hello"]]],expected:[[3,3],[],[0,5]]},
{title:"Unique names",task:"Write solve(names) to return the number of distinct names in the list. Names are case-sensitive.",starter:"def solve(names):\n    pass",cases:[[["Ada","Ada","Lin"]],[[]],[["A","a"]]],expected:[2,0,2]},
{title:"Inventory total",task:"Write solve(items) to sum the numeric quantities in a dictionary.",starter:"def solve(items):\n    pass",cases:[[{a:2,b:4}],[{}],[{x:7}]],expected:[6,0,7]},
{title:"Rectangle class",task:"Define a Rectangle class with width and height, and an area() method. The checker creates an instance and calls area().",starter:"class Rectangle:\n    def __init__(self, width, height):\n        pass\n\n    def area(self):\n        pass",cases:[[3,4],[0,8],[2,5]],expected:[12,0,10],kind:"rectangle"},
{title:"Running squares",task:"Write solve(n) to return a list of squares from 0 through n-1.",starter:"def solve(n):\n    pass",cases:[[0],[3],[5]],expected:[[],[0,1,4],[0,1,4,9,16]]},
{title:"First matching index",task:"Write solve(values, target) to return the first matching index, or -1 if the target is absent.",starter:"def solve(values, target):\n    pass",cases:[[[2,4,4],4],[[],3],[[1,2],8]],expected:[1,-1,-1]},
{title:"Task completion count",task:"Write solve(tasks) to count dictionaries whose 'done' field is True.",starter:"def solve(tasks):\n    pass",cases:[[[{done:true},{done:false}]], [ [] ], [[{done:true},{done:true}]]],expected:[1,0,2]}
];
