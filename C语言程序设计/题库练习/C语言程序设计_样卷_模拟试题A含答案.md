# C语言程序设计 模拟试题 A（含答案）

> 资料类型：样卷（模拟练习）
> 来源：由仓库维护者提供，原始文件为 RTF 格式（`参考习题(带答案）.rtf`），此处为去格式转换版。
> 说明：题面与答案与原件一致；原件的表格排版（题号/得分栏）在转换后仅保留文字。
> 复核状态：**待复核** —— 试卷非河南大学官方发布，适用课程与年份以任课教师要求为准。

---

c语言程序设计模拟试题A
专业 班级 学号 姓名
题号
一
二
三
四
五
六
七
八
总分
得分
1、单选题（15分）
1、若有定义：int a=8, b=5, c； 执行语句c = a/b+0.4 ；后，c的值为（ B ）。
A) 1.4 B) 1 C) 2.0 D) 2
2 、以下程序中，while 循环的次数是（ B ）。
#include <stdio.h>
void main(void)
{ int i = 0;
while (i<10) {
if (i<1) continue;
if (i==5) break;
i++;
}
}
A) 1 B) 死循环，不能确定次数 C) 6 D) 10
3、以下程序的输出结果是（ A ）。
#include <stdio.h>
void main(void)
{ int a = 0, i;
for (i=1; i<5; i++)v {
switch (i) {
case 0:
case 3: a += 2;
case 1:
case 2: a += 3;
default: a += 5;
}
}
printf(“%d”, d);
}
A) 31 B) 13 C) 10 D) 20
5、执行以下程序后的输出结果是（ C ）
#include <stdio.h>
void main(void)
{
int i = 0, j = 0, a = 6;
if ((++i>0)||(++j>0)) a ++;
printf(“i=%d, j=%d, a=%d”, i, j, a);
}
A) i=0, j=0, a=6 B) i=1, j=1, a=7 C) i=1, j=0, a=7 D) i=0, j=1, a=7
6、执行以下程序后的输出结果是（ D ）
#include <stdio.h>
void main(void)
{
char a[]=”abc\0abc”;
printf(“%s”, a);
}
A) abc\0abc B) abc\ C) abc\0 D) abc
7、以下程序的输出结果是（ C ）
#include <stdio.h>
void main(void)
{
int a = 1, b = 2, c = 3;
printf(“%d”, c>b>a);
}
A) 2 B) 1 C) 0 D) 3
8、执行以下程序后，a的值为（ D ）。
int *p, a = 10, b=1;
p = &a; a = *p + b;
A) 12 B) 编译出错 C) 10 D) 11
9、以下正确的叙述是（ C ）。
A) 在C语言中，main函数必须位于文件的开头
B) C语言每行中只能写一条语句
C) C语言本身没有输入、输出语句
D) 对一个C语言进行编译预处理时，可检查宏定义的语法错误
10、以下各语句或语句组中，正确的操作是（ C ）。
A) char s[5]="abcde"B) char *s; gets(s);
C) char *s; s="abcde";D) char s[5]; scanf("%s", &s);
11、设有以下说明语句，则下面的叙述中不正确的是（ B ）。
struct ex {
int x ; float y; char z ;
} example;
A) struct结构体类型的关键字 B) example是结构体类型名
C) x,y,z都是结构体成员名 D) struct ex是结构体类型
12、对以下程序段，while 循环执行的次数是（ A ）。
int k=0
while (k=1) k++;
A) 无限次 B) 有语法错，不能执行 C) 一次也不执行 D) 执行1次
13、若已定义：int a[9]，*p=a；并在以后的语句中未改变p的值，则不能表示a[1] 地址的表达式是（ C ）。
A) p+1 B) a+1 C) a++ D) ++p
14、函数调用:strcat(strcpy(str1,str2),str3)的功能是（ C ）。
A) 将串str1复制到串str2中后再连接到串str3之后
B) 将串str1连接到串str2之后再复制到串str3之后
C) 将串str2复制到串str1中后再将串str3连接到串str1之后
D) 将串str2连接到串str1之后再将串str1复制到串str3中
15、在下列选项中，不正确的赋值语句是（ D ）。
A) ++t; B) n1=(n2=(n3=0)); C) k=i==j; D) a=b+c=1;
2、程序填空（26分）
1、求1！+2！+3！+。。。+10！
#include <stdio.h>
void main(void)
{
float s = 0, t = 1;
int n;
for (n=1; n<=10 ; n++) {
s=s+t ;
t=t*n ;
}
printf(“1！+2！+3！+。。。+10！=%f”, s);
}
2、以下程序是用来统计从键盘输入的一个正整数中各位数字中零的个数，并求各位数字中最大者。例如：1080其零的个数是2，各位数字中最大者是8。
#include <stdio.h>
void main(void)
{
unsigned long num, max, t;
int count;
count=max=0;
scanf("%ld", &num);
do {
t= num%10 ;
if(t==0) ++count;
else
if(max<t) max=t ;
num/=10;
} while(num);
printf("count=%d,max=%ld", count, max);
}
3、下面程序的功能是:输出100以内能被3整除且个位数为6的所有整数。
#include <stdio.h>
void main(void)
{
int i, j;
for(i=0; i<10; i++) {
j = i*10+6;
if ( j%3==0 ) continue;
printf("%d",j);
}
}
4、以下函数的功能是，把两个整数指针所指的存储单元中的内容进行交换。
void exchange(int *x, int *y)
{
int t;
t=*y;
*y = *x ;
*x = t ;
}
3、阅读程序，4、写出程序的输出结果（24分）
1、#include <stdio.h>
void main(void)
{
char *s, *s1 = “here is”, *s2 = “key”;
s = s1;
while (*s1!=’\0’) s1++;
while (*s1++=*s2++);
s2 = s;
while (*s2!=’\0’) s2++
printf(“%d”, s2-s);
}
2、#include <STDIO.H>
void main(void)
{
static int a[] = {1, 3, 5, 7};
int *p[3] = {a+2, a+1, a};
int **q = p;
printf(“%d”, *(p[0]+1) + **(q+2));
}
3、include <stdio.h>
void main(void)
{
int num,c;
printf("请输入一个整数：");
scanf("%d",&num);
do {
c=num%10;
printf("%d",c);
} while((num/=10)>0);
printf("");
}
4、include <stdio.h>
fut(int **s, int p[2][3])
{
**s=p[1][1];
}
void main(void)
{
int a[2][3] = {1,3,5,7,9,11}, *p;
p = (int *) malloc(sizeof(int));
fut(&p,a);
printf("%d",*P);
}
5、编程（35分）
（1）sum=2+5+8+11+14----，输入正整数n，求sum的前n项和。
（2）求1~100间的素数(素数>1，且除了1和自身外，不能被任何其它整数整除。
（3）使用指针数组对输入输入的3个整数序列（每个序列5个整数）进行排序，排序方法
不限。
(10) 有15个数存放在一个数组中，输入一个数，用折半查找法找出该数是数组中第几个元素。若该数不在数组中，则打印出“No found”。
c语言程序设计模拟试题B
专业 班级 学号 姓名
题号
一
二
三
四
五
六
七
八
总分
得分
6、单选题（15分）
1、以下程序的输出结果是（ C ）。
#include <stdio.h>
void main(void)
{ int a = 5, b = 4, c = 6, d;
printf(“%d”, d=a>b?(a>c?a: c): b);
}
A) 5 B) 4 C) 6 D) 不确定
2、以下程序的输出结果是（ A ）。
void main(void)
{ int a = 4, b = 5, c = 0, d;
d = !a && !b || !c;
printf(“%d”, d);
}
A) 1 B) 0 C) 非0的数 D) -1
3、以下程序的输出结果是（ C ）。
#include <stdio.h>
int f(void)
{ static int i = 0;
int s =1;
s += i;
i++;
return (s);
}
void main(void)
{
int i, a = 0;
for (i=0; i<5; i++) a += f()
printf(“%d”, a);
}
A) 1 B) 0 C) 非0的数 D) -1
4、执行以下程序段后的输出结果是（ A ）。
int x = 2, y = 3, z;
z = (x++, y++);
printf(“%d”, z);
A) 3 B) 2 C) 5 D) 4
5、执行以下程序后的输出结果是（ A ）。
#include <stdio.h>
void main(void)
{
int i = 010, j =10, a = 0x10;
printf(“%d, %d, %d”, i, j, a);
}
A) 8, 10, 16 B) 8, 10, 10 C) 10, 10, 10 D) 10, 10, 16
6、以下程序的输出结果是（ D ）。
#include <stdio.h>
void main(void)
{
int a = 7, float x = 2.5; y = 4.7;
printf(“%g”, x+a%3*(int)(x+y)%2/4);
}
A) 0 B) 2.75 C) 2 D) 2.5
7、下列语句行中，哪些语句能正确进行字符小、串赋值操作（ C ）。
A) char st[4][5] B) char s[5]={‘A’, ‘B’, ‘C’, ‘D’, ’E’} C) char *s; s = “ABCDE”;
D) char *s; scanf(“%s”, s);
8、以下程序的输出结果是（ D ）。
#include <stdio.h>
void main(void)
{
char a[] = {9, 8, 7, 6, 5, 4, 3, 2, 1, 0}, *p = a+5;
printf(“%d”, *--p);
}
A) 非法 B) a[4]的地址 C) 3 D) 5
9、以下程序的运行结果是（ ）。
#include <stdio.h>
void main(void)
{
int a[4][3]={ 1, 2, 3, 4, 5, 6, 7, 8, 9,10,11,12};
int *p[4], j;
for (j=0; j<4; j++) p[j]=a[j];
printf("%2d,%2d,%2d,%2d", *p[1], (*p)[1], p[3][2], *(p[3]+1));
}
A) 4, 4, 9, 8B) 程序出错C) 4, 2,12,11D) 1, 1, 7, 5
10、以下C语言中，对函数不正确的描述是（ D ）。
A) 当用数组名作形参时，形参数组改变可使实参数组随之改变
B) 允许函数递归调用
C) 函数形参的作用范围只是局限于所定义的函数内
D) 函数说明必须在主调函数之前
11、以下所列的各函数首部中，正确的是（ C ）。
A) void play(var :Integer,var b:Integer) B) void play(int a,b)
C) void play(int a,int b) D) Sub play(a as integer,b as integer)
12、以下程序执行后sum的值是（ C ）
void main(void)
{
int i , sum;
for (i=1;i<6;i++) sum+=i;
printf("%d",sum);
}
A)15 B)14 C) 不确定 D）0
13、以下叙述中不正确的是（ C ）。
A) 在C中，函数中的自动变量可以赋初值，每调用一次，赋一次初值。
B) 在C中，在调用函数时，实在参数和对应形参在类型上只需赋值兼容。
C) 在C中，外部变量的隐含类别是自动存储类别。
D) 在C中，函数形参可以说明为register变量。
41、在C语言中，合法的字符常量是（ B ）。
A) '\084' B) '' C) 'ab' D) "\0"
15、以下函数调用语句中含有的实参个数是（ B ）。
func((exp1,exp2),(exp3,exp4,exp5));
A) 1 B) 2 C) 4 D) 5
二、程序填空（26分）
1、定义compare(char *s1, char *s2)函数，以实现比较两个字符串大小的功能。
#include <stdio.h>
void compare(char *s1, char *s2)
{
while(*s1&&*s2&& *s1==*s2 ) {
s1++;
s2++ ;
}
return *s1-*s2 ;
}
void main(void)
{
printf("%d", compare("abCd", "abc");
}
2、函数fun的功能是：使字符串str按逆序存放。
void fun (char str[])
{
char m; int i, j;
for (i=0, j=strlen(str); i< j ; i++, j--) {
m = str[i];
str[i] = str[j-1] ;
str[j-1] = m;
}
printf("%s",str);
}
3、以下程序的功能是：从键盘上输入若干个学生的成绩，统计计算出平均成绩，并输出低于平均分的学生成绩，用输入负数结束输入。请填空。
#include <stdio.h>
void main( void)
{
float x[1000]，sum=0.0，ave，a；
int n=0，i；
printf("Enter mark：}n")；
scanf("%f"，&a)；
while (a>=0.0&& n<1000) {
sum+ =a ；
x[n]= a ；
n++； scanf("%f"，&a)；
}
ave= sum/n ；
printf("Output：}n")；
printf("ave=%f"，ave)；
for (i=0;i<n;i++)
if ( x[i]<ave ) printf ("%f",x[I]);
}
4、以下fun函数的功能是:累加数组元素中的值.n为数组中元素的个数, 累加的和值放入x所指的存储单元中。
void fun(int b[ ],int n, int *x)
{
int k, r=0;
for (k=0; k<n; k++) r = r+b[k] ;
*x = r;
}
7、阅读程序，8、写出程序的输出结果（24分）
1、#include <stdio.h>
void main(void)
{
int x = 1;
{
int x = 2;
{
int x = 3;
printf(“x= %d”, x);
}
printf(“x= %d”, x);
}
printf(“x= %d”, x);
}
2、#include <STDIO.H>
void main(void)
{
static char s[] = “china”, c;
int i, j;
for (i=0; i<5; i++)
for (j=4; j>=1; j--)
if (s[j]<s[j-1]) {
c = s[j]; s[j] = s[j-1]; s[j-1] = c;
}
printf(“%d”, *(p[0]+1) + **(q+2));
}
3、include <stdio.h>
void f(int c)
{ int a=0;
static int b=0;
a++;
b++;
printf("%d: a=%d, b=%d", c, a, b);
}
void main(void)
{ int i;
for (i=1; i<=3; i++) f( i );
}
4、#include <stdio.h>
struct stu {
int num;
char name[10];
int age;
};
void fun(struct stu *p)
{
printf("%s",(*p).name);
}
void main(void)
{
struct stu students[3]={ {9801,"Zhang",20}, {9802,"Wang",19}, {9803,"Zhao",18} };
fun(students+2);
}
四、编程（35分）
（1）输入一个double 类型的数，使该数保留小数点后2位，且对第3位进行四舍五入处理。
（2）编写函数strcopy(s, t)，将字符串 s 复制到字符串 t 中
。
（3）求2~1000中的所有完数(某数因子和等于其本身的数称为完数。例：28的因子是1，2，4，7，14，且1+2+4+7+14=28，故28是完数。)
c语言程序设计模拟试题C
专业 班级 学号 姓名
题号
一
二
三
四
五
六
七
八
总分
得分
9、单选题（15分）
1、若变量a 是int 类型，并执行了语句a = ‘A’+1.6；后，则正确的叙述是（ C ）。
A) a的值是字符’C’ B) a的值是浮点型 C) a的值是字符’A’的ASCII值加1
D) 不允许字符型和浮点型相加
2、执行以下程序段后，变量y的值是（ B ）。
int x, y;
x = 1;
y = (++x*5);
A) 5 B) 10 C) 15 D) 20
3、9、执行以下程序段后的输出结果是（ B ）
int x = 10;
printf(“%d ”, ++x);
printf(“%d ”, x--)
A) 11 10 B) 11 11 C) 10 11 D) 10 10
4、执行以下程序后的输出结果是（ ）
#include <stdio.h>
void main(void)
{
int x = 10;
printf(“%d %d %d”,++x, --x, -x++);
}
A) 11 10 -10 B) 10 10 -10 C) 10 11 -11 D) 11 11 -10
5、下面正确的自定义标识符是（ A ）
A) a2b3 B) int C) int abc D) 2a3b
6、以下程序的输出结果是（ C ）
#include <stdio.h>
void main(void)
{
int a = 12, n = 5;
printf(“%d”, a%2==(n%2));
}
A) 01 B) 1 C) 0 D) 0x1
7、若有下列说明和语句：int a[4][5], (*p)[5]; p = a; 则对a数组元素的正确引用是（ D ）。
A) p+1 B) *(p+3) C) *(p+1)+3 D) *(*p+2)
8、执行printf("%d", strlen("a\""))语句，其输出结果是（ D ）。
A) 8 B) 7 C) 6 D) 4
9、若定义a[][2]={1,2,3,4,5,6,7}; 则a数组中行的大小是（ C ）。
A) 2 B) 3 C) 4 D) 无确定值
10、若fp为文件指针，且文件已正确打开，i为long型变量，以下程序段的输出结果是
（ ）。
fseek(fp, 0, SEEK_END)
i=ftell(fp);
printf("i=%ld", i);
A) -1B) fp所指文件的长度，以字节为单位
C) 0D) 2
11、当调用函数时，实参是一个数组名，则向函数传送的是（ B ）。
A) 数组的长度 B) 数组的首地址
C) 数组每一个元素的地址 D) 数组每个元素中的值
12、若变量c为char类型，则能正确判断出c为小写字母的表达式是（ D ）。
A) 'a'<=c<= 'z' B) (c>= 'a')||(c<= 'z')
C) ('a'<=c)and ('z'>=c) D) (c>= 'a')&&(c<= 'z')
13、以下对C语言函数的有关描述中，正确的是（A ）。
A) 在C中，调用函数时，只能把实参的值传送给形参，形参的值不能传送给实参
B) C函数既可以嵌套定义又可以递归调用
C) 函数必须有返回值，否则不能使用函数
D) C程序中有调用关系的所有函数必须放在同一个源程序文件中
14、若有以下定义和语句，则则输出结果是（ D ）
int **pp,*p,a=10,b=20;
pp=&p;p=&a;p=&b;printf("%d",*p,**pp);
A)10,20 B)10,10 C)20,10 D)20,20
15、设有语句char a='\72'; 则变量a包含的字符个数是（ A ）。
A）1 B）2 C）3 D）说明不合法
10、程序填空（26分）
1、以下程序用来检查二维数组是否对称（即：对所有i，j都有a[i][j]=a[j][i]）。
#include <stdio.h>
void main(void)
{
int a[4][4]={1,2,3,4, 2,2,5,6, 3,5,3,7, 8,6,7,4};
int i, j, found=0;
for(j=0; j<4; j++){
for(i=0; i<4; i++)
if ( a[i][j]!=a[j][i] ) {
found= 1 ;
break;
}
if(found) break;
}
if(found) printf("不对称}n");
else printf("对称}n");
}
2、下面程序的功能是：将字符数组a中下标值为偶数的元素从小到大排列,其它元素不变。
#include <stdio.h>
#include <string.h>
void main(void)
{
char a[]="clanguage",t;
int i, j, k;
k = strlen(a);
for (i=0; i<=k-2; i+=2)
for (j=i+2; j<=k; j+=2 )
if ( a[i]>a[j] ) {
t=a[i]; a[i]=a[j]; a[j]=t;
}
puts(a);
printf("");
}
3、以下程序中用户由键盘输入一个文件名，然后输入一串字符（用#结束输入）存放到此文件文件中形成文本文件，并将字符的个数写到文件尾部。
#include <stdio.h>
void main(void)
{
FILE *fp；
char ch，fname[32]； int count=0；
printf("Input the filename ：")；scanf("%s"，fname)；
if ((fp=fopen( fname ，"w+"))==NULL) {
printf("Can't open file：%s "，fname)；
exit(0)；
}
printf("Enter data：}n")；
while ((ch=getchar())!="#") {
fputc(ch，fp)；
count++；
}
fprintf( fp ，"%d"，count)；
fclose(fp)；
}
4、以下程序求a数组中的所有素数的和，函数isprime用来判断自变量是否为素数。素数是只能被1和本身整除且大于1的自然数。
#include <stdio.h>
int isprime(int);
void main(void)
{
int i,a[10],*p=a,sum=0;
printf("Enter 10 num:");
for (i=0;i<10;i + + ) scanf("%d",&a[i]);
for (i=0;i<10;i + + )
if (isprime(*(p+ )) == 1) {
printf("%d",*(a+i));
sum += *(a+i);
}
printf("sum=%d",sum);
}
int isprime(int x)
{
int i;
for (i=2;i<=x/2;i + + )
if (x%i = = 0) return (0);
;
}
三、阅读程序，写出程序的输出结果（24分）
1、#include <STDIO.H>
void increment(void);
void main(void)
{
increment();
increment();
increment();
}
void increment(void)
{
static int x = 0;
x ++;
printf("x = %d", x);
}
2、#include <stdio.h>
void main(void)
{
int array[10] = {1, 2, 4, 5, 6, 0, 0, 0, 0, 0}, i;
printf("");
for (i=0; i<10; i++) printf("%3d ", array[i]);
printf("");
for (i=9; i>=2; i--) array[i] = array[i-1];
array[2] = 3;
for (i=0; i<10; i++) printf("%3d ", array[i]);
printf("");
}
3、include <stdio.h>
void main(void)
{
static char a[]="ABCDEFGH",b[]="abCDefGh";
char *p1,*p2;
int k;
p1=a; p2=b;
for(k=0;k<=7;k++)
if (*(p1+k)==*(p2+k)) printf("%c",*(p1+k));
printf("");
}
4、#include <stdio.h>
int fun(int x,int y,int *cp,int *dp)
{
*cp=x+y; *dp=x-y;
}
void main(void)
{
int a, b, c, d;
a=30; b=50;
fun(a,b,&c,&d);
printf("%d,%d", c, d);
}
四、编程（35分）
（1）通过函数的递归调用计算阶乘
。
（2）编写函数strcompare(s1，s2)，按照字典顺序比较两个字符串s1和s2，若两串相等返
回0；若串s1>s2，则返回+1；若串s1<s2，则返回-1。
75fFlipH0fFlipV0fLockAspectRatio1WrapText0fLineOK1f3DOK0fShadowOK1fFilled0lineStyle0fLine0wzName图片 1posrelh1posrelv1fLayoutInCell10100090000031d01000002001c00000000000500000009020000000005000000020101000000050000000102ffffff00050000002e0118000000050000000b0200000000050000000c02000260071200000026060f001a00ffffffff000010000000c0ffffffb7ffffff20070000b70100000b00000026060f000c004d61746854797065000030001c000000fb0220ff0000000000009001000000000402001054696d6573204e657720526f6d616e00b7c5c477c0c5c47720c0c77700003000040000002d01000008000000320af400a70601000000327908000000320af400cf0301000000327908000000320af40015010100000032791c000000fb0280fe0000000000009001010000000402001054696d6573204e657720526f6d616e00b7c5c477c0c5c47720c0c77700003000040000002d01010004000000f001000008000000320aa001e40501000000637908000000320aa001fa0201000000627908000000320aa0013a000100000061791c000000fb0280fe0000000000009001000000020402001053796d626f6c00774000000039070af9b7c5c477c0c5c47720c0c77700003000040000002d01000004000000f001010008000000320aa001be04010000003d7908000000320aa001ec01010000002b790a00000026060f000a00ffffffff0100000000001c000000fb021000070000000000bc02000000860102022253797374656d000000000a0021008a0100000000010000007ce41200b9c1c477040000002d01010004000000f0010000030000000000
（3）编程找出1000以内的满足勾股定理的整数组(a，b，c)。
