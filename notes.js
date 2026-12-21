const lessonNotes=[
[
"Strings need matching quotes. A comma in print() separates values and inserts a space by default.",
"Names can contain letters, digits and underscores, but cannot start with a digit. Assignment can change the value a name refers to.",
"Use type() to inspect a value. Converting with int() can fail if the text is not a valid whole number.",
"Try entering a number. To calculate with it, use int(input(...)) and handle invalid input when needed.",
"Multiplication happens before addition. Use parentheses to make the order clear. The ** operator calculates powers.",
"Negative indexes count from the end. A slice such as word[1:4] includes positions 1, 2 and 3."
],[
"Conditions can compare values with ==, !=, < or >=. Remember that = assigns a value.",
"An if chain can have several elif branches and at most one else. Indent each branch consistently.",
"An empty list is false in a condition. Use parentheses when combining several conditions to make intent clear.",
"Use range(start, stop) to choose a starting point. The stop value is excluded.",
"Check that something changes on each pass. Otherwise the condition may stay true indefinitely.",
"continue is useful for skipping invalid entries. break exits only the innermost loop."
],[
"List indexes can be used to replace an item. pop() removes and returns an item, while append() adds one.",
"Leaving out the start or stop selects from the beginning or to the end. A third slice value controls the step.",
"A one-item tuple needs a comma, as in (5,). Tuple unpacking assigns each element to a separate name.",
"Accessing a missing key with square brackets raises KeyError. get() returns None unless you provide a default.",
"Set elements must be hashable. Use set() for an empty set because {} creates an empty dictionary.",
"The expression comes first, followed by the loop and optional filter. For complex logic, a regular loop can be clearer."
],[
"Parameters are names in the definition. Arguments are the values supplied when calling the function.",
"Printing a result displays it. Returning a result lets the caller store it or use it in another expression.",
"Default values are evaluated when the function is defined. Use None when you need to create a new list on every call.",
"Positional arguments follow parameter order. Keyword arguments use the parameter name and can be reordered.",
"An inner function can read names in its enclosing function. Prefer returning values over modifying global names.",
"Use lambda for a short expression, such as a sorting key. Use def when you need several statements."
],[
"Catch specific exceptions so unexpected errors remain visible. Put only the code that may fail inside try.",
"Cleanup can include closing a resource. A with statement often handles that cleanup for you.",
"Raise ValueError when a value has the right general type but is outside the allowed range.",
"Tracebacks show the chain of calls. Reproduce the problem with a small example and inspect values near the failing line."
],[
"Create notes.txt first or use the writing example to make a file. Relative paths are resolved from the working directory.",
"Use a new filename while experimenting. Mode a appends to a file and mode x creates a file only if it does not exist.",
"JSON supports strings, numbers, booleans, null, arrays and objects. Python dictionaries with string keys map naturally to JSON objects.",
"CSV fields are read as strings by default. Convert numeric fields explicitly when calculations require numbers."
],[
"Importing math makes its functions available through the module name. You can also import a specific function.",
"Counter returns a dictionary-like object of counts. Access a character's count by using it as a key.",
"After creating an environment, activate it in your terminal or call its Python directly. Recreate it for each project.",
"A requirements file can record dependencies. Install the listed packages into your project's virtual environment."
],[
"__init__ initializes an instance after creation. Assign instance attributes through self.",
"Call an instance method with an object followed by a dot and the method name. Each instance can hold different state.",
"super() can call behavior from a base class. Prefer composition when one object contains another rather than being a kind of it.",
"Use @dataclass for classes that mainly hold data. Field annotations describe the expected types."
],[
"An iterator remembers its position. When it runs out of values, next() raises StopIteration.",
"Generators can process large sequences without keeping every result in memory. Consume a generator in a for loop.",
"A wrapper can run code before or after the wrapped function. functools.wraps preserves useful function metadata.",
"Type hints help editors and checking tools find mistakes. They do not automatically validate incoming values.",
"A context manager can run cleanup in a finally block. This also works when the with block raises an exception."
],[
"An algorithm can use extra memory as well as time. A running total needs only a fixed amount of extra space.",
"bisect_left() returns the insertion position that keeps a list sorted. Check the value at that position to confirm a match.",
"list.sort() changes a list in place and returns None. sorted() creates a new list. Use reverse=True for descending order.",
"A list is convenient for a stack with append() and pop(). Use deque for efficient removals from the front."
],[
"Use the index when you need both a position and its value. Unpack the pair into two names.",
"Dates have no time of day. Use datetime objects when you need a time as well, and consider time zones for real events.",
"asyncio can coordinate multiple waiting tasks. In a normal script, start a coroutine with asyncio.run().",
"Use parser.parse_args() to read the actual command line. The example supplies an empty list to keep the demonstration predictable."
],[
"Test normal cases and edge cases, such as an empty list. A test should make the expected behavior clear.",
"Run tests with python -m unittest. Methods whose names start with test are discovered by unittest.",
"Keep reusable functions separate from startup code. This lets tests import the functions without launching the whole program.",
"Extend the tracker by adding a function to mark a task done. Then save and reload the task list using JSON."
]];

