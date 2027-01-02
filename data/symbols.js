/* What every letter in the formulas means, chapter by chapter.
   "## 11.1" starts a chapter; "## *" holds meanings that never change. One line per symbol: key | other key = meaning.
   An underscore marks where the subscript starts (C_v is printed as C with a small v and matches "Cv" in the text). */
window.NAGAR_SYM=String.raw`
## *
! N W
Σ = "add up all of them"
g = acceleration due to gravity, 9.81 m/s²
f_ck = characteristic cube strength of concrete, N/mm²: the strength that 95 % of test cubes reach
f_y = yield stress of the steel, N/mm²
FS = factor of safety
SS = simply supported
UDL = uniformly distributed load: load spread evenly along the beam
IS = Indian Standard code
RC | RCC = reinforced concrete: concrete with steel bars in it
M10 | M15 | M20 | M25 | M30 | M50 = grade of concrete; the number is its cube strength in N/mm²
Fe250 | Fe415 | Fe500 | Fe550 = grade of steel bar; the number is its yield stress in N/mm²
Rs = rupees
! GATE Chézy kWh MJ mW kV Hz mm cm km kN MN µg µPa mL kJ kW
ISMB = Indian Standard medium-weight beam; the number after it is its depth in mm
BOD = biochemical oxygen demand: oxygen that bacteria use to eat the dirt, mg/L
BOD₅ = oxygen used up in five days, mg/L
M40 = grade of concrete; the number is its cube strength in N/mm²
E250 = structural steel with a yield stress of 250 N/mm²
PW = Physics Wallah, the class these notes follow
! MPa
FBD = free body diagram: the body alone, with all its forces
ΣM = sum of all moments
SDOF = single degree of freedom: one mass that can move in one way
DOF | DOFs = degrees of freedom: the ways in which it can move
FoS = factor of safety
SPT = standard penetration test
CPM = critical path method
WSM = working stress method
BMD = bending moment diagram
SFD = shear force diagram
UDLs = loads spread evenly
IRC = Indian Roads Congress
PCC = plain concrete, without steel
! II III IV VI UU CU CD ISO
ΣF_x = sum of the forces sideways
ΣF_y = sum of the forces upward
CG = centre of gravity
ΣM_A | ΣM_B | ΣM_C = sum of the moments about that point
FEMs = fixed-end moments
Fe410 = structural steel with a breaking stress of 410 N/mm²

## 1.1
atan2 = a calculator function that gives an angle from its sideways and upward parts
x = the horizontal direction
P | Q = the two forces, N
R = resultant: the single force that does the same job as all of them together
θ = angle between the two forces
α = angle of the resultant, measured from P towards Q
F = any one of the forces
F_x = part of a force along x
F_y = part of a force along y
θ_R = direction of the resultant, measured from the x-axis
A | B = two arrows; also their size
a_x | a_y | a_z | b_x | b_y | b_z = parts of the arrows along the three directions
i = one step east
j = one step north
k = one step up

## 1.1$
y = the direction north, or upward
R_x = part of the resultant sideways
R_y = part of the resultant upward

## 1.1&
N = newton
! s
ΣM = sum of all moments

## 1.1$@The two wires on the pole
! A B

## 1.1@A·B = A B cos θ @@ size of A × B
θ = angle between the two arrows

## 1.1@Fx = F cos θ
θ = angle of the force, measured from the x-direction

## 1.1~
y = the upright direction

## 1.2
O = the point about which you take the moment
a = distance between the two forces of the couple, m
M = moment: the turning effect of a force, N·m
F = the force, N
d = perpendicular distance from the turning point to the line of the force, m
R_A = load carried at A, N
R_B = load carried at B, N
M_A = moment about A
M_O = moment about the point O
x | y = position of the force measured from O
F_x = part of the force along x
F_y = part of the force along y
θ = angle between the force and the lever

## 1.2$
! A B C D AB BC CD DA ABCD
ΣM_pivot = sum of the moments about the support
W_B = weight hung at B
! Up

## 1.2%
A = first place of the force
B = the new place of the force
M_DL = moment of the dead load
M_IL = moment of the imposed load
DL = dead load
b = distance of the load from the other support
L = distance between the supports

## 1.2&
R = resultant force, N
! N
! m

## 1.2~
P | Q = two forces that act at the same point, N
A = the point where the forces act; for the couple, where the first force acts
B = the point where the second force of the couple acts
R = resultant of P and Q
P_x = part of P along x
P_y = part of P along y
Q_x = part of Q along x
Q_y = part of Q along y
R_x = part of R along x
R_y = part of R along y
F_i = each force in turn
M_couple = moment of the couple, N·m
d = distance of the point O from the line of the nearer force, m

## 1.3
F_x = part of each force along x
F_y = part of each force along y
M = moment of each force about a chosen point
P | Q = two of the three forces in balance
R = the third force in balance; for a lift, the push of the floor on the person
α | β | γ = the angle opposite each force, that is, between the other two
T₁ = tension in the shallow rope; in the pulley problem, T is the string tension
T₂ = tension in the steep rope
T = tension in the string, N
m = mass, kg
m₁ | m₂ = the two masses, kg
a = acceleration, m/s²
t = time
W = weight of one roller, or of the bell, N

## 1.3$
r = radius of the sphere
! A B AB b
H = level part of the slanted load
R_B = upward push at B, kN
V_A = upward push at A, kN
H_A = sideways push at A, kN
V = upright part of the slanted load
! Up

## 1.3%
θ = angle of the ropes with the level
V = upright reaction
M = moment of the fixed support
T = tension in the rope

## 1.3&
F = each force, N
ΣF = sum of all forces

## 1.3$@A ball against a wall
R = push of the wall, N
W = weight of the sphere, N
α = angle of the string with the wall

## 1.3$@A beam with a slanted load
W = weight

## 1.3$@A ring on a string
P = the level force on the ring, N

## 1.3~
FBD = free body diagram: the body alone, with all its forces
T = tension in the string, N
x = any angle

## 1.4
L = length of the ladder
R = push of the wall on the ladder
α = slope angle
W = weight
F = friction force, N
N = normal reaction: how hard the two surfaces press together, N
μ = coefficient of friction
μ_s = coefficient of static friction (before sliding)
μ_k = coefficient of kinetic friction (while sliding)
F_k = friction while sliding, N
φ = angle of friction
θ_min = smallest safe angle of the ladder with the floor
θ = angle of the ladder with the floor; for the rope, the angle of contact in radians
T₁ = tension on the tight (heavy) side of the rope
T₂ = tension on the slack side, the side you hold
e = 2.718, the base of natural logarithms
Q = load on the wedge
P = push
M | m = masses of the two blocks
μk = friction number while sliding
a = acceleration
p = pitch, the step from one thread to the next, mm
η = share of the work that arrives at the load

## 1.4$
F_max = the most friction that the ground can give

## 1.4%
H = sideways push on the wall
DL = dead load
β = angle of the pull above the level floor

## 1.4&
d_m = average diameter of the thread
η = efficiency
P = force that you need, N
πd = once round the screw, mm
p = pitch of the screw, mm
d = diameter of the screw, mm

## 1.4^
d = diameter of the screw, mm

## 1.4$@pressed against a wall
F = level force that presses the block, N

## 1.4@p = 10 mm, d = 50
d = diameter of the screw, mm
p = pitch, mm

## 1.4@tan α = p/(π d)
d = diameter of the screw, mm
p = pitch, the step from one thread to the next, mm
α = slope of the thread
P = push at the edge of the screw
W = load on the screw

## 1.4~
β = angle of the pull above the horizontal
P_min = the smallest pull that moves the block
ΣF_x = sum of the forces sideways
ΣF_y = sum of the forces upward
ΣM = sum of the moments
T = tension in the rope at one place, N
P = pull on the rope of the block, N
N = push of the ground on the block, the ladder or the rope, N
θ = angle of the ladder with the floor; for the rope, the angle it has gone round, in radians

## 1.5
! A
ΔM = change in bending moment
ΔV = change in shear force
N = axial force: push or pull along the beam
V = shear force at the cut, kN
M = bending moment at the cut, kN·m
M_max = largest bending moment
x = distance from the left end, m
W = point load, kN
P = point load, kN
w = load spread along the beam, kN per metre
L = span, m
R_A = reaction at support A
M₀ = moment applied directly to the beam (a couple)
RA | RB = push of the two supports
RC = push of the support at C, kN

## 1.5$
! A B C H HB AH
R = push of each support
V_B | V_C = shear force at that point
M_A | M_B | M_C = bending moment at that point
M_H = moment at the hinge, always zero
M_max = largest bending moment
R_A | R_B | R_C | R_H = push at that point, kN
! Up

## 1.5%
c/c = distance from centre to centre of the supports
d = effective depth of the beam

## 1.5&
SFD = shear force diagram
a | b = distances of the load from the two supports, m

## 1.5$@Two loads on a beam
F = each force on one side of the cut, kN
ΣF = all forces on one side of the cut, kN
x = distance of the force from the cut, m

## 1.5~
A = the left support

## 1.6
F = force in the member that is cut, kN
m = number of members
j = number of joints
r = number of support reactions
F_AC | F_AB = force in the member between those two joints; plus is tension, minus is compression
F_U1U2 = force in the top chord
F_L1L2 = force in the bottom chord
F_U1L2 = force in the diagonal
C = compression
T = tension

## 1.6$
D_s = number of forces that statics alone can't find
! A B AB ABC L0 L1 L2 L3 U1 U2 L0U1 U1U2 U1L2 U2L3 L1L2
R_L0 | R_L3 = upward push at the two ends, kN
R_B = upward push at B, kN
F_L1L2 = force in the bottom bar
F_U1U2 = force in the top bar
F_U1L2 = force in the diagonal
! C T
! Up

## 1.6%
KL = effective length of the member
KL/r = slenderness of the member
r = number of reactions; in KL/r, the radius of gyration
DL = dead load
IL = imposed load
EQ = earthquake load
K = factor for how the ends are held
L = length of the bar

## 1.6$@Three members of a longer
! L₀
! L₁
! L₂
! L₃
! U₁
! U₂
! L₀U₁
! U₁L₂
! U₂L₃
! U₁U₂
! L₁L₂

## 1.6~
ΣF_x = sum of the forces sideways
ΣF_y = sum of the forces upward

## 1.7
x = distance measured sideways
A = area
A_i = area of each piece
y_i | x_i = distance of each piece's own centroid from the reference line
ȳ | x̄ = distance of the whole shape's centroid from the reference line
r = radius
V = volume swept out when the area is spun about an axis
S = surface swept out when a curve is spun about an axis
L = length of the curve being spun
x_cm = position of the centre of mass
m_i = each mass
k = number of the curve
n = power of the curve
R = radius of the disc
dx = width of one thin strip
y = height of the curve
A₁ = area of the plate, mm²
A₂ = area of the hole, mm²
x₁ = distance of the plate's centroid from the left edge, mm
x₂ = distance of the hole's centroid from the left edge, mm
# 0.424 = 4/(3π)
b = width of the area
h = height of the area

## 1.7$
Σm = sum of the masses

## 1.7%
b_f = width of the slab that works with the beam
l₀ = distance between the points where the moment is zero
b_w = width of the web
D_f = thickness of the slab
! T
x | y = distances of each piece's own centroid from the reference lines

## 1.7~
θ = angle of the thin strip
y = height above the base

## 1.8
I = second moment of area (moment of inertia), mm⁴: how well the shape resists bending
I_xx = second moment of area about the x-axis
I_yy = second moment of area about the y-axis
I_zz = second moment about the axis at right angles to the area
J = polar second moment of area, used for twisting
I_G = second moment about the axis through the centroid
A = area of the section
y | x = distance of each bit of area from the axis
h = distance between the two parallel axes
k = radius of gyration
Z = section modulus, mm³
y_max = distance from the axis to the farthest edge
b = width
d = depth; for a circle, the diameter
I_x | I_y = about the two lines in the paper
B = outer width
D = outer depth
a = one of the areas
! m

## 1.8$
! T
ȳ = height of the centroid above the bottom, cm
MI = moment of inertia

## 1.8%
E_c = Young's modulus of concrete
E_s = Young's modulus of steel
f_cr = stress at which concrete cracks in bending
L = length of the rod

## 1.8&
σ = bending stress
M = bending moment
E = Young's modulus
r = radius

## 1.9
m = mass, kg
k = stiffness: force needed to push the top 1 m sideways, N/m
x = how far the mass has moved from rest
ẍ = its acceleration
ẋ = its velocity
ω_n = natural frequency, radians per second
f_n = natural frequency, swings per second (Hz)
T = period: time for one full swing, s
Δ = how far the structure would move if its own weight acted sideways, m
δ_st = sag under its own weight, m
W = weight, N
c = damping coefficient
c_c = critical damping: just enough to stop any swinging
ξ = damping ratio, c divided by c_c
ω_d = frequency with damping, radians per second
δ = logarithmic decrement: how quickly the swings die out
x_n = size of one swing; the next one is numbered n + 1
x_N = size of the swing after N cycles
x₀ = size of the first swing
N = number of swings counted
DMF = dynamic magnification factor: how many times bigger the movement is than under a steady load
r = forcing frequency divided by natural frequency
L = length of the pendulum, m
a = acceleration; for the hinged arm, its length
b = the constant in a = −bx; for the hinged arm, how far the spring is from the hinge
A = greatest distance from the middle
ω = speed of the swing, rad/s
φ = where it starts
f = swings in a second
l = length of the pendulum
k₁ | k₂ = stiffness of each spring
E = stiffness of the material
I = second moment of area
t = time
s = second
d = a very small change of what follows: dx/dt is the speed, d²x/dt² the acceleration
# 0.4985 = √9.81/(2π); the sag must be in metres
x₁ | x₂ = size of one swing and of the next

## 1.9$
v = speed, m/s
e = 2.718, the base of natural logarithms

## 1.9%
! Σ1
k_i | ki = stiffness of each spring
T_a = natural period of the building, s
v_max = largest speed
X = greatest distance from the middle
h = height of the building, m
d = width of the building in the direction of the shaking, m
L = length of the beam or cantilever, m
e = 2.718, the base of natural logarithms

## 1.9&
X = greatest distance from the middle
F₀ = size of the repeating force, N
ω = rhythm of the force, rad/s

## 1.9^
x_1 | x_2 | x₁ | x₂ = size of one swing and of the next

## 1.9$@Three short ones
δ = sag under its own weight, m
ω = natural frequency, rad/s

## 1.9~
FBD = free body diagram: the body alone, with all its forces
X = greatest distance from the middle
PE = potential energy: energy stored in the spring
T_d = time for one swing with damping, s
n = number of the swing
E = whole energy, N·m
t = time, s
e = 2.718, the base of natural logarithms

## 2.1
C_h = correction for slope
h = height difference between the two ends of the tape
L = length measured, m
C_t = correction for temperature
C_p = correction for pull
C_s = correction for sag
α = how much the steel grows per metre for each °C
T = temperature in the field
T₀ = temperature at which the tape was standardised
P = pull used in the field, N
P₀ = pull at which the tape was standardised
A = cross-section area of the tape
E = Young's modulus of the tape steel
w = weight of the tape per metre, N/m
σ = standard deviation of the readings
W = weight of the whole tape
P_n = normal tension
v = reading minus average
e | e₁ | e₂ | e_a | e_b | e_x = errors
s = metres for 1 cm of paper; on the vernier, one part of the main scale
n = how many; on the vernier, its parts
R = radius of the earth
θ = slope
d = how far off the line
L₁ | L₂ = the two pieces
x = one reading
a | b = two measured sides
k = a fixed number
l = longest offset, m

## 2.1$
! m
L_m = measured length
L_true = real length
l′ = real length of the chain
l = printed length of the chain
σ_A = standard deviation of the area

## 2.1%
a = first measured side
b = second measured side
l = longest offset
x = one reading
w = weight of each metre of the tape; for the average: weight of a reading
l′ = real length and printed length of the tape
w₁ | w₂ = weights of the two readings

## 2.1&
C = correction of the length
H = height above the sea
y = the second measured value
x = the first measured value; in the least-squares line, the value you look for
σ_x = standard deviation of x
σ_y = standard deviation of y
σ_A = standard deviation of the product A
w = weight in each observation
a = factor in each observation
l = reading in each observation

## 2.1^
# 24 = comes from the curve in which the tape hangs

## 2.1$@Three short ones about lengths
P = the angle that is measured
a | b = the two measured sides

## 2.1@(1 × 1 + 3 × 3
P = the most probable value of the angle

## 2.1@average with weights
w = weight of a reading: how much you trust it

## 2.1@height above the sea
h = height above the sea, m

## 2.1@longest offset: l
α = how many degrees your right angle is wrong

## 2.1@sum: e = √
n = the power of x
x = the measured value
k = a fixed number

## 2.2
E = east declination
W = west declination
AB | BC | CD | DA = the lines of the walk, each from one station to the next

## 2.2$
! A B N25
QB = bearing counted from north or south, 0 to 90°
WCB = bearing counted clockwise from north, 0 to 360°

## 2.2%
S = south
N = north
FB = fore bearing
BB = back bearing
TB = true bearing
MB = magnetic bearing
δ = declination, plus to the east
! N

## 2.2&
! N25
! N

## 2.2$@Turning the needle right
! N
T = true bearing
M = magnetic bearing, what the needle shows
D = declination, east plus

## 2.3
n = number of sides
L = latitude: how far north a line goes
D = departure: how far east a line goes
l = length of the line
θ = bearing of the line
e = closing error: the gap between where you end and where you began
ΔN = how far north
ΔE = how far east
ΣL = sum of all latitudes
δl = error of the length
N = north
S = south
E = east
W = west

## 2.3$
! P Q PQ QR RS SP N30
WCB = bearing counted clockwise from north, 0 to 360°

## 2.3%
cL = correction of the latitude
Σl = whole length of the way

## 2.3$@The gap after going round
c = correction of one side, m

## 2.3$@Three short ones on a traverse
ΔL = difference of the two north values, m
ΔD = difference of the two east values, m

## 2.4
! m
HI = height of instrument: level of the telescope's line of sight
RL = reduced level: height above the datum
BM = bench mark, a point whose level is already known
BS = back sight: staff reading on a point of known level
FS = fore sight: last reading before the instrument is moved
d = length of the sight, km
V = volume of earthwork, m³
L = length between the two end sections, m
A₁ = area of the first end section, m²
A₂ = area of the second end section, m²
A_m = area of the middle section, m²
e = how much the sight rises in each metre
S = change of the reading
D = distance to the staff
R = radius of the glass tube
h = height of the eye, m
O₁ | O₂ | O₃ | O₄ | O₅ | O_n = offsets
B = width of the top
y = height of the bank
h₁ = depths where one square meets
h₂ = depths where two squares meet
h₃ = depths where three squares meet
h₄ = depths where four squares meet
A = area
n = number of marks, of offsets, or of the side slope
a = in the hillside formula, how far the ground lies above the road at its middle
b = half the width of the road
r = the hill rises 1 in r
s = the bank slopes s flat to 1 upright
h₆ = depth where six triangles meet
a₁ | b₁ = readings of the two staffs with the instrument in the middle
a₂ | b₂ = readings of the two staffs with the instrument outside

## 2.4$
! P Q
Δh = difference of the heights
RLs = heights above the datum

## 2.4%
n = number of marks on the bubble, or of offsets; for the bank: it slopes n sideways to 1 upward
s = the bank slopes 1 in s
r = the hill slopes 1 in r
d = length of the sight; for areas: distance between two offsets; for the bubble: length of one mark
O_even = offsets with even numbers
O_odd = offsets with odd numbers
ΔRL = last height minus first height
C = correction for curvature and refraction, in m
Δh = difference in height of the two banks

## 2.4&
! m
C_c = correction for the curve of the earth
C_r = correction for refraction, the bending of light
α = angle for one mark of the bubble
s = change of the staff reading; for bank slopes, s flat to 1 upright
O_others = all offsets between the first and the last
even = offsets with even numbers
odd = offsets with odd numbers

## 2.4^
Σeven = sum of the second, fourth, sixth ... offset, m
Σodd = sum of the third, fifth, seventh ... offset, m

## 2.4$@Four short ones on heights
c = correction for round earth and bending of light, m
Σeven = sum of the second, fourth ... offset, m
Σodd = sum of the third, fifth ... offset, m

## 2.4$@Heights across a river
! A B P Q

## 2.4@angle for one mark = d/R @@ 6 marks of 2 mm
d = length of one mark on the tube, m

## 2.4@bottom at A 205.75
A | B = the two ends of the trench

## 2.4@straight pieces: A = d @@ curved pieces @@ every d = 5 m
d = distance from one offset to the next, m

## 2.5
D = horizontal distance to the staff, m
k = multiplying constant of the telescope, usually 100
s = length of staff seen between the two stadia hairs, m
C = additive constant, zero in modern telescopes
θ = angle of the sight above or below horizontal
V = height difference, m
α = vertical angle to the target
f = focal length of the object lens
i = spacing of the stadia hairs
d = distance from the lens to the instrument's axis
θ₁ | θ₂ = the two angles
β = angle between your sights to the two ends of the bar
h = height of the top; for the leaning staff, the middle reading
R = the point where the instrument stands
A | B = the two stations
# 100 = the usual value of k, fixed by the maker of the telescope

## 2.5$
RL = reduced level: height above the datum

## 2.5%
d = distance between the two stations
h = height of the top
α = angle up to the target; for the bar: angle under which it's seen
S = length of the bar

## 2.5&
S = length of the bar, 2 m

## 2.5@D = s/(tan θ₂
s = distance between the two targets on the staff, or length of the bar, m

## 2.5@same height of the instrument: D = d
d = distance between the two places of the instrument, m

## 2.6%
L = length on the ground
l = length on the paper
n = number of the scale: 1 cm on paper is n cm on the ground

## 2.6$@How exact is a map
L = length on the ground
l = length on paper
n = second number of the scale 1 : n

## 2.7
S = scale of the photograph
f = focal length of the camera
H = flying height above sea level (above the object's base in the relief formula)
h = height of the ground or object
d = relief displacement: how far the top of an object leans outward on the photo
r = distance of its image from the centre of the photo
L = length of the land
W = width of the land
X | Y = place on the ground
x = place on the photograph
y = place on the photograph; in the tilt formula, distance from the isocentre
b = distance of the two picture centres on the photograph
Δp = parallax difference: how much further the top jumps than the foot
t = tilt
h₁ = height of the foot
L = length of the land
W = width of the land
l = length of a photograph
w = width of a photograph
! N

## 2.7$
! a c
MSL = mean sea level

## 2.7%
N = number of photographs
A = area of the land
p_l = overlap along the flight, as a share
p_w = overlap across the flight, as a share
L = length covered by one photograph
W = width covered by one photograph

## 2.7$@Four numbers from the air
A = whole area, km²
A₁ = new ground in one photograph, km²
n = number of photographs

## 2.8
T = tangent length: from the intersection point back to the start of the curve
R = radius of the curve, m
Δ = deflection angle: how much the road turns
PC = point where the curve starts
PI = point where the two straights meet
PT = point where the curve ends
δ = deflection angle to set for each chord, in minutes
c = chord length, m
S = shift: how far the circle moves inward to make room for the transition
L = length of the curve; in the shift formula, length of the transition
E = external distance: from the intersection point to the middle of the curve
M = mid-ordinate: from the long chord to the middle of the curve
LC = long chord: straight line from the start to the end of the curve
D = degree of the curve
x = distance along the line
c_n = this chord
c_{n−1} = the chord before
l = length along the spiral
y = distance from the tangent
v = speed, m/s
a = how fast the sideways push may grow
g₁ | g₂ = the two slopes
P | Q = two points on the two straight lines that can be reached
# 180 = degrees in half a turn, which is π radians

## 2.8$@Chord and middle
C = long chord, m
M = from the chord to the middle of the curve, m

## 2.8$@Pegging out the new curve
L_s = length of the transition, m

## 2.8@below the tangent: y
L = length of the vertical curve, m
y = how far the curve lies below the tangent, m

## 2.8@shift = L²/(24 R) @@ angle turned at its end @@ whole tangent = @@ true spiral @@ length for comfort
L = length of the transition curve, m

## 2.9
! A
! B

## 2.9%
AP = way from A to the pier
AB = base line on the bank
P = the pier; in sin P the angle there

## 2.9$@Is the rectangle right
a = longer side, m
b = shorter side, m
d = diagonal, m
d₁ | d₂ = the two diagonals, m
x = push of the upper side, m

## 2.9$@Setting out the pier
AB = base line, m
AP = from A to the pier, m
A | B = angle at the end of the base line
P = angle at the pier

## 2.10
RQD = rock quality designation

## 3.1
S = degree of saturation: how full of water the gaps are
e = void ratio: volume of gaps divided by volume of grains
w = water content: weight of water divided by weight of dry soil
G = specific gravity of the grains: how many times heavier than water
γ = unit weight of the soil as it is, kN/m³
γ_d = dry unit weight, kN/m³
γ_w = unit weight of water, 9.81 kN/m³
PI = plasticity index
w_L = liquid limit: water content at which the clay starts to flow
w_P = plastic limit: water content at which it starts to crumble
LI = liquidity index: 0 at the plastic limit, 1 at the liquid limit
D_r = relative density: 0 % is loosest, 100 % is densest
e_max = void ratio in the loosest state
e_min = void ratio in the densest state
γ_t = bulk unit weight, kN/m³
γ_sat = unit weight when all spaces are full of water, kN/m³
γ′ = unit weight under water, kN/m³
γ_min = dry unit weight of the sand in its loosest state
γ_max = dry unit weight of the sand in its densest state
n = porosity
a_c = air content
n_a = air voids
w_t = water as a share of the wet weight
w_s = shrinkage limit
W₁ | W₂ | W₃ | W₄ = the four weighings, as explained in the text above
W_d = dry weight of the cake
V₁ = volume of the wet cake
V_d = volume of the dry cake
SR = shrinkage ratio
I_f = flow index
N₁ = blows at the water content w₁
N₂ = blows at the water content w₂
w₁ = first water content
w₂ = second water content
CI = consistency index
A = activity
S_t = sensitivity
V = whole volume of the soil, grains and gaps together, m³

## 3.1$
W_w = weight of the water
W_s = weight of the grains
ρ_w = density of water
ρ_d = dry density of the soil
C_c = compression index
NC = normally consolidated
V_borrow = volume in the pit
V_fill = volume in the bank
γ_d,borrow = dry unit weight in the pit
γ_d,fill = dry unit weight in the bank
Vborrowγd = volume × dry unit weight in the pit: the grains stay the same
Vfillγd = volume × dry unit weight in the bank: the grains stay the same
RC = relative compaction: dry density compared with the densest state

## 3.1%
γ_dmax = largest dry unit weight from the laboratory
e_dry = void ratio of the dry sample

## 3.1&
v = speed at which a grain sinks
γ_s = unit weight of the grains
D = size of the grain
μ = viscosity of water
γ_d,max = largest dry unit weight in the laboratory

## 3.1$@The jar of pond clay
V_v = volume of the spaces
V_s = volume of the grains

## 3.1@from a wet cake
W₁ = weight of the wet cake

## 3.1~
V_s = volume of the grains
V_v = volume of the gaps
W_w = weight of the water
W_s = weight of the grains

## 3.2
PI = plasticity index
w_L = liquid limit, %
CI = the group name: clay of intermediate plasticity
C_u = coefficient of uniformity: how wide the range of sizes is
C_c = coefficient of curvature: whether the middle sizes are present
D₁₀ = grain size that 10 % of the soil is finer than
D₃₀ = grain size that 30 % of the soil is finer than
D₆₀ = grain size that 60 % of the soil is finer than
V = speed at which the grain sinks, m/s
G = specific gravity of the grains
γ_w = unit weight of water, 9810 N/m³
D = size of the grain, m
μ = viscosity of water, N·s/m²
H = depth at which you measure, m
t = time since the stirring, s
GI = group index
a | b | c | d = the four numbers from the table
S = first letter of the group: sand
C = clay
A = the A-line of the plasticity chart: clay lies above it, silt below

## 3.2$
w_P = plastic limit, %
SW = well-graded sand

## 3.2%
G = specific gravity of the grains
H = depth that the grain has sunk, m

## 3.2&
L = low liquid limit
I = medium liquid limit
H = high liquid limit
! U

## 3.3
! J
OMC = optimum moisture content: the water content that gives the densest packing
MDD = maximum dry density
ZAV = zero air voids: the density if no air at all were left
γ_d = dry unit weight, kN/m³
G = specific gravity of the grains
γ_w = unit weight of water, 9.81 kN/m³
w = water content
n_a = air voids: share of the total volume that is air
e = void ratio: space between the grains/volume of the grains
ΔH = how much thinner the layer gets
H = thickness of the layer
Δe = change of the void ratio
e₁ = void ratio at the start
E = energy for each cubic metre, kJ/m³
m = mass of the hammer, kg
h = height of the fall, m
V = volume of the mould, m³
S = degree of saturation
ΔV = change of the volume, m³

## 3.3$
ρ = density wet
ρ_d = density dry

## 3.3%
γ = weight of 1 m³ of wet soil, kN

## 3.3@ΔH/H = ΔV/V
V = volume of the layer, m³

## 3.4
σ′ = effective stress: the part carried by grain pressing on grain, kPa
σ = total stress: weight of everything above, per square metre, kPa
u = pore water pressure, kPa
z = depth, m
γ′ = submerged unit weight of the soil, kN/m³
γ_w = unit weight of water, 9.81 kN/m³
i = hydraulic gradient: head lost per metre of flow
i_c = critical gradient: the upward gradient at which sand boils
G = specific gravity of the grains
e = void ratio
v = velocity of flow through the soil
k = permeability: how easily water passes through
q = flow, m³/s
A = area the water passes through
k_h = permeability along the layers
k_v = permeability across the layers
H = thickness of each layer
Q = volume of water collected
L = length of the sample
h = head of water
t = time
a = area of the standpipe
h₁ = head at the start
h₂ = head at the end
h_c = height to which water climbs, cm
C = constant of the soil
D₁₀ = size that 10 % of the soil is finer than
j = seepage force on each cubic metre, kN/m³
v_s = real speed of the water in the spaces
n = porosity
μ = viscosity of the water
d = size of the grains
x = thickness of the sand laid on top, m
# 2.303 = ln 10; it changes log₁₀ into ln
γ_sat = unit weight of the soil when it is full of water, kN/m³

## 3.4$
γ_bulk = unit weight of the moist soil above the water table
k_i = permeability of each layer
H_i = thickness of each layer

## 3.4%
d = size of the grains
WT = water table

## 3.4&
T = surface tension of water, N/m
α = angle at which the water meets the grain
d = diameter of the tube, or size of the grains

## 3.4@constant level: k = Q L
Q = water that comes through in one second

## 3.4~
h = head lost in the soil, or height of the water in the pipe at the time t
a = area of the thin pipe
z = height of the soil column

## 3.5
! B
q = seepage for each metre length of weir, m³/s
k = permeability, m/s
H = total head lost, m
N_f = number of flow channels in the flow net
N_d = number of head drops in the flow net
i_e = exit gradient: gradient where the water comes out
i_c = critical gradient, about 1
k_x = permeability sideways
k_z = permeability up and down
k′ = the single permeability to use in the redrawn net
h = total head, m
x = distance to the side, m
z = height, m
u = pore pressure, kN/m²
γ_w = unit weight of water
σ = total stress
σ′ = effective stress
D₁₅ = size that 15 % of the grains are finer than
D₅₀ = size that 50 % of the grains are finer than
D₈₅ = size that 85 % of the grains are finer than
α₁ = angle before the border
α₂ = angle after the border
k₁ = permeability before the border
k₂ = permeability after the border
l = length of the last box, m

## 3.5$
γ_sat = unit weight of the soil full of water
γ′ = unit weight of the soil under water
i = hydraulic gradient
A = area of the sample
L = length of the sample

## 3.5%
x′ = distance in the redrawn net

## 3.5&
Δh = head lost over the last square
l = length of the last square
d = level distance that belongs to the base parabola of the dam

## 3.5$@Water that comes up through sand
q = flow, mL/s

## 3.5~
b = side of one square of the net, m
Δh = head lost from one line to the next, m
i = hydraulic gradient: head lost per metre
Δq = flow through one channel
v_x = speed of the water sideways
v_z = speed of the water upward

## 3.6
R = radius of the circular load
σ_z = vertical stress added at depth z, kPa
Q = point load at the surface, kN
z = depth below the surface, m
r = sideways distance from the load, m
q = pressure under the footing, kPa
B = width of the footing, m
L = length of the footing, m
I_B = Boussinesq's influence factor
K_B = factor of Boussinesq
K_W = factor of Westergaard
m = B/z
n = L/z
A = m² + n² + 1, only a shortcut
I = influence factor for the corner of a rectangle
N = number of fields covered on Newmark's chart
s = side
# 0.4775 = 3/(2π)

## 3.6%
D = diameter of the round area
q′ = load on each metre of the line, kN/m
θ = angle under which you see the strip from below, in radians

## 3.6&
μ = Poisson's ratio
x = sideways distance from the line load

## 3.6~
u = 1 + r²/z², only a shortcut for the integral
r = radius of the thin ring, m
Q = load

## 3.7
S = settlement, mm
H = thickness of the clay layer
C_c = compression index: how squashy the clay is
C_r = recompression index: the same, for a clay being loaded again
e₀ = void ratio before loading
σ′₀ = effective stress before building, kPa
σ′₁ = effective stress after building, kPa
σ′_p = the largest stress the clay has ever carried, kPa
T_v = time factor, a number with no units
T₅₀ = time factor at 50 % consolidation
T₉₀ = time factor at 90 % consolidation
c_v = coefficient of consolidation: how fast the clay squeezes out water
t = time
t₉₀ = time to reach 90 % of the settlement
d = longest path the water must travel to get out, m
m_v = volume compressibility
Δσ′ = stress added by the building
u = excess water pressure
z = depth
k = permeability
γ_w = unit weight of water, 9.81 kN/m³
NC = normally consolidated: never loaded more than it is now
OC = overconsolidated: once carried more than it does now
H_s = height of the grains alone
W_s = dry weight of the sample
A = area of the sample
a_v = coefficient of compressibility, m²/kN
Δe = change of the void ratio
wL = liquid limit, %
U = part of the settlement that has happened
S_s = secondary settlement
C_α = secondary compression index
t₁ = beginning of the time you look at
t₂ = end of the time you look at
OCR = overconsolidation ratio
e = void ratio
G = specific gravity of the grains
Δσ = added stress
w_L = liquid limit, %
w = water content
σ′_old = largest pressure the clay ever felt, kPa
Q = load of the footing, kN
B = width of the footing, m
ΔH = change of the height, mm

## 3.7$
! D
t₅₀ = time for half of the settlement
! Δlog
! Go

## 3.7%
t₅₀ = time at which half of the sinking is done
t₉₀ = time at which 90 % of the sinking is done

## 3.7&
σ′ = effective stress
log = logarithm to base 10
! Δlog
! Up

## 3.7~
σ′ = effective stress, kPa

## 3.8
τ = shear strength: the sliding stress the soil can resist
τ_f = shear strength: shear stress at which the soil fails, kPa
c′ = effective cohesion, kPa
σ′ = effective stress pressing on the failure plane, kPa
φ′ = effective friction angle
z_c = depth of the tension cracks
H_c = tallest vertical cut that can stand unsupported
c = cohesion of the clay, kPa
γ = unit weight of the soil, kN/m³
σ′₁ = largest effective stress at failure, kPa
σ′₃ = smallest effective stress at failure, kPa
σ = pressure on the plane
σ₁ = largest principal stress at failure
σ₃ = smallest principal stress at failure
φ = friction angle
N = tan²(45° + φ/2)
A₀ = area at the start
ε_v = share by which the volume shrinks
ε_a = share by which the height shrinks
q_u = strength of a clay sample without side pressure
T = turning force on the vane
d = diameter of the vane
h = height of the vane
Δu = rise of the water pressure
Δσ₁ | Δσ₃ = rise of the two principal stresses
A | B = Skempton's coefficients
p = centre of Mohr's circle
q = radius of Mohr's circle
PI = plasticity index
u = pressure of the water in the soil
c_u = undrained cohesion

## 3.8$
σ_v = upright total stress, kPa
σ_h = sideways total stress, kPa
φ_u = friction angle without drainage

## 3.8%
φ_u = friction angle without drainage
Δ = change of what follows
z = depth to which the clay cracks

## 3.8&
! CU

## 3.8$@How deep can the trench be
z = depth of the cracks at the top, m

## 3.8@A = A₀ (1 @@ 15 cm², 25 %
A = area of the sample now

## 3.9
Δσ = stress added by the building
B = width of the footing
A_r = area ratio: how much soil the sampler pushes aside
D_w = outside diameter of the sampler
D_c = inside diameter of the cutting edge
D_s = inside diameter of the tube
D_t = outside diameter of the tube
N = SPT blow count
N′ = corrected blow count
D₁ = inside diameter of the cutting edge
D₂ = outside diameter of the cutting edge
D₃ = inside diameter of the tube
D₄ = outside diameter of the tube
C_i = inside clearance
C_o = outside clearance
L_r = recovery ratio
q_c = resistance at the tip of the cone, kN/m²
H = depth of the rock or lower layer, m
X = distance of the bend in the graph from the hammer, m
V₁ = speed of the wave in the upper layer, m/s
V₂ = speed of the wave in the lower layer, m/s
ρ = resistivity of the ground, ohm metres
a = distance between two rods, m
V = voltage between the inner rods
I = current through the outer rods
# 100 = makes it a percentage
N₁ = number of blows, corrected for the depth
σ′ = stress between the grains at the depth of the test, kN/m²

## 3.9$
OD = outer diameter
ID = inner diameter

## 3.9%
D = diameter of the pile
Δσ = stress added by the building
σ = stress
N_1 = number of blows, corrected for the depth
σ′ = stress between the grains at the depth of the test, kN/m²

## 3.10
FSI = free swell index
V_d = volume the soil settles to in water
V_k = volume the soil settles to in kerosene
d_e = diameter of clay served by one drain

## 3.10$
U = part of the settlement that must happen before building
S_needed = settlement needed now
S_final = settlement in the end
n = distance ratio of the drains
d_w = diameter of a drain

## 3.10%
s = distance between the drains

## 3.10&
w_L = liquid limit
PI = plasticity index
s = distance between the drains, m

## 3.10$@Pressing the clay
S = settlement at a given time, mm
t = time, years
T_v = time factor
d = longest way of the water, m
c_v = coefficient of consolidation, m² a year

## 4.1$
W₁ = dry weight
W₂ = wet weight

## 4.1%
W_2 = weight after a day in water
W_1 = dry weight
m = metre

## 4.1$@Bricks for a path
N = number of bricks
A = area of the path, m²
l | b = length and width of a brick, m
j = joint, m

## 4.1$@How much does the brick
w = water absorption, %

## 4.2
C₃S = tricalcium silicate
C₂S = dicalcium silicate
C₃A = tricalcium aluminate
C₄AF = tetracalcium aluminoferrite
OPC = ordinary Portland cement
P = water for normal stiffness, in % of the cement
H = water
Na₂O = sodium oxide, one of the two alkalis
K₂O = potassium oxide, one of the two alkalis
C₃S₂H₃ = the gel that makes cement strong (calcium silicate hydrate)
Ca(OH)₂ = calcium hydroxide, slaked lime
CaO | SiO₂ | Al₂O₃ | Fe₂O₃ | SO₃ = share of this oxide in the cement, %

## 4.2$
CaO = lime in the clinker, %
SiO₂ = silica in the clinker, %
Al₂O₃ = alumina in the clinker, %
Fe₂O₃ = iron oxide in the clinker, %
SO₃ = sulphur trioxide in the clinker, %

## 4.2%
C = lime CaO, %
S = silica SiO₂, %
A = alumina Al₂O₃, %
F = iron oxide Fe₂O₃, %
S̄ = sulphate SO₃, %
IST = initial setting time
FST = final setting time
! Le

## 4.3
FM = fineness modulus: a bigger number means coarser sand
FM_c = fineness modulus of the coarse aggregate
FM_f = fineness modulus of the fine aggregate
FM_t = fineness modulus wanted for the mix

## 4.3&
FM_target = fineness modulus that you want

## 4.3$@How many boxes
V = volume of the damp sand, m³
V₀ = volume of the dry sand, m³
b = bulking

## 4.4
OPC = ordinary Portland cement
f_c = strength of the concrete
A | B = constants found by testing
w/c = water–cement ratio by weight
E_c = Young's modulus of concrete, N/mm²
f_cr = flexural strength: stress at which concrete cracks in bending
x = gel–space ratio: how much of the space is filled by hardened cement
α = share of the cement that has reacted
c = weight of cement
w = weight of water
C = cement, g
W₀ = water, g
P = load when it breaks
L = span, or length of the cylinder
b = width of the beam
d = depth of the beam
a = distance of the crack from the support
D = thickness of the cylinder
f = strength in pulling
S = strength of the concrete, N/mm²
A | B = two numbers from tests with your own cement
# 240 = strength of solid gel with no gaps, N/mm², from the tests of T. C. Powers
# 0.657 = cm³ of gel that grow from 1 g of cement
# 0.319 = volume of 1 g of cement in cm³

## 4.4$
θ = creep coefficient
E = Young's modulus, N/mm²

## 4.4%
NDT = testing without destroying
UPV = ultrasonic pulse velocity

## 4.4^
A | B = two numbers from tests with your own cement
# 5000 = from many tests, IS 456, cl. 6.2.3.1
# 0.7 = from many tests, IS 456, cl. 6.2.2

## 4.4$@Pulling, stiffness
ε = strain by creep
θσ = creep coefficient × stress, N/mm²

## 4.5
! m
f′_ck = target mean strength: the average to aim for
s = standard deviation: how much the cube results scatter
w/c = water–cement ratio by weight
X = extra strength from the table of IS 10262, N/mm²
# 1.65 | 1.645 = 5 % of all cubes lie this many standard deviations below the average
# 3.5 = assumed scatter for M10 and M15, N/mm²
# 4.0 = assumed scatter for M20 and M25, N/mm²
# 5.0 = assumed scatter from M30 on, N/mm²

## 4.5$
G = specific gravity
f′ = strength to aim for, N/mm²
! m

## 4.5%
V_a = share of the volume that is aggregate
C = kg of cement in 1 m³
W = kg of water in 1 m³
G_c = specific gravity of the cement
ρ_c = density of the cement, 3150 kg/m³
V = volume left for sand and stone in 1 m³ of concrete

## 4.5&
G_c = specific gravity of the cement

## 4.5$@The mix for the hall
V = room for sand and stone, m³

## 4.5$@The same mix after rain
S = weight of the sand, kg

## 4.5~
μ = average strength of all cubes, N/mm²
P = chance
f = strength of one cube, N/mm²

## 4.6
CaCO₃ = calcium carbonate, limestone
CaO = calcium oxide, quicklime
CO₂ = carbon dioxide
H₂O = water
Ca(OH)₂ = calcium hydroxide, slaked lime

## 4.6%
v = volume of one brick
V = volume of the wall

## 4.6$@Bricks, cement and sand
V = volume of the wall, m³
v = volume of one brick, m³
D = dry mortar, m³
N = number of bricks

## 4.7
MC = moisture content
W = weight as received
W_d = weight after oven drying
FSP = fibre saturation point: cell walls full of water, cavities empty

## 4.7^
# 100 = turns the share into %

## 4.8
d = diameter of the bar, mm
Fe250 | Fe415 | Fe500 | Fe550 = steel grades; the number is the yield stress in N/mm²
HYSD = high yield strength deformed bars
TMT = thermo-mechanically treated bars
l = length of one step, or of one small piece
E = stiffness, N/mm²
E_f = stiffness of the fibre
E_m = stiffness of the matrix
V_f = share of the volume that is fibre
V_m = share of the volume that is matrix
l_c = shortest length at which a fibre can break instead of slipping out
σ_f = strength of the fibre
τ = grip between fibre and matrix, N/mm²
n = number of steps

## 4.8%
! C
! Fe500D
! D

## 4.8$@Can the rusty bars
m = weight of 1 m of bar, kg

## 4.8@l_c = σ_f d
d = thickness of the fibre, mm

## 4.9
C = carbon
FCC = face-centred cubic: atoms at the corners and the middle of each face
BCC = body-centred cubic: atoms at the corners and one in the centre
APF = atomic packing factor: share of the space filled by atoms
x_A | x_B = how strongly each atom pulls electrons
e = 2.718; in the stress formulas, the strain
r = radius of an atom
a = side of the cube; in the crack formula, half the length of the crack
h | k | l = the three numbers of the plane
G = stiffness against shear
b = step of the dislocation (Burgers vector)
σ = stress
ε = true strain
ε̇ = speed of the strain
K = strength of the material at a strain of 1
n = how much it hardens while it flows
m = how much it depends on the speed
K_c = fracture toughness
Y = number for the shape, near 1
R | R₀ | R₄₅ | R₉₀ = narrowing against thinning, at that angle to the rolling direction
σ_y = yield stress, N/mm²
σ₀ = yield stress with very large grains, N/mm²
d = size of the grains, m

## 4.9%
σ_y = yield stress
σ₀ = resistance of a single large crystal
k = a number of the metal
d = size of the grains
n = number of atoms in one cube

## 4.9&
σ_y = yield stress, N/mm²
σ₀ = yield stress with very large grains, N/mm²
d = size of the grains, m

## 4.10
V = voltage; in the condenser, too
I = current
R = resistance
ρ = resistivity: resistance of a cube of 1 m
ρ₁ | ρ₂ = resistivity at the two temperatures
L = length
A = area
J = current for each area
σ = conductivity, 1/ρ
E = electric field, volt for each metre
E_i = field inside the material
E₀ = largest field
v = average speed of the electrons
v_d = average speed of the electrons along the wire
n = number of free electrons in a cubic metre
p = number of holes in a cubic metre
n_i = electrons, or holes, in the pure material
N_D = foreign atoms that give an electron
N_A = foreign atoms that take an electron
e = charge of an electron, 1.6 × 10⁻¹⁹ C
τ = time between two collisions
m = mass of an electron, 9.1 × 10⁻³¹ kg
μ = mobility: speed for each field
μ_n = mobility of electrons
μ_p = mobility of holes
α = change for each degree; for atoms, how easily they are pulled apart
ΔT = change of temperature
T = temperature in kelvin
T_c = temperature below which the resistance is gone
H = magnetic field from outside, A/m
H_c = field that ends superconduction
H₀ = the same at 0 K
J_c = largest current for each area
r = radius of the wire
C = capacity of a condenser; in the laws of Curie, a constant of the material
ε₀ = 8.854 × 10⁻¹² F/m, for empty space
ε_r = how many times more than empty space
ε′ | ε″ = the two parts of ε_r in an alternating field
d = distance of the plates
P = polarisation: dipoles in each cubic metre
N = number of atoms or dipoles in a cubic metre
χ | χ_m = how strongly the material answers
θ = Curie temperature
δ = loss angle
ω = 2π × frequency
B = magnetic field in the material, tesla
M = its own magnetism, A/m
μ₀ = 4π × 10⁻⁷ H/m, for empty space
μ_r = how many times more than empty space
V_H = Hall voltage
w = thickness in the direction of B
R_H = Hall coefficient
D = electric flux density, C/m²
j = marks the part that lags a quarter turn
ε = permittivity: how well a material lets a field build up
ρ_thermal = part of the resistivity that comes from heat
ρ_residual = part that comes from foreign atoms and faults; it stays in the cold

## 4.10$
Wb = weber, the unit of magnetic flux: 1 Wb/m² is 1 tesla

## 5.1
σ = stress: force on each unit of area, N/mm²
ε = strain: stretch divided by original length
δL = stretch, mm
δ = stretch, mm
E = Young's modulus: stiffness of the material, N/mm²
UTS = ultimate tensile strength
G = shear modulus: stiffness against shearing
K = bulk modulus: stiffness against being squeezed from all sides
μ = Poisson's ratio: how much a bar thins as it is stretched
ε_x | ε_y | ε_z = strain in each direction
σ_x | σ_y | σ_z = stress in each direction
ε_v = volumetric strain: change in volume divided by volume
ΔV = change in volume
V = original volume
ε_x | ε_y | ε_z = strain in the three directions
σ_x | σ_y | σ_z = stress in the three directions
U = energy stored
h = height of the fall
p = pressure
y | z = the two other directions
P = pull or load on the bar, N
A = cross-section area, mm²
L = original length, mm

## 5.1$
d₀ = diameter at the start
ΔL = stretch until it broke
RA = reduction of area
ΔA = loss of area at the neck

## 5.1%
σ_t = true stress
ε_t = true strain
A_current = area at that moment
σ_e = stress at the elastic limit
V = volume of the bar; in τ = V/A, the shear force

## 5.1&
τ = shear stress, N/mm²
γ = shear strain: change of a right angle, in radians
V = shear force; in the energy formulas, volume of the bar
L₀ = length before the test
L_f = length after the test
A₀ = area before the test
A_f = area after the test
ε_d = strain of the diameter
ε_L = strain along the length

## 5.1~
ABCD = the four corners of the small square
AC = its diagonal
τ = shear stress, N/mm²
γ = shear strain: how much the right angle changes
ε_AC = strain of the diagonal
σ_impact = stress when the weight falls
σ_sudden = stress when the load comes all at once, without falling
A = cross-section area, mm²
L = length of the bar, mm
P = load, N

## 5.2
d₂ = diameter at the other end of the tapering bar, mm
d₁ = diameter at one end of the tapering bar, mm
A₂E₂ = area of the brass times its stiffness E
A₁E₁ = area of the steel times its stiffness E
P₂ = the part of the force that the brass takes
P₁ = the part of the force that the steel takes
P = the force that pulls or presses, N
α = how much the material grows per unit length for each °C
L = length of the bar, mm
ΔT = rise in temperature, °C
δ_t = how much the bar would grow if free
σ = stress in the bar, N/mm²
E = Young's modulus, N/mm²
Δ = how far the support gives way, mm
P_s = load carried by the steel
P_b = load carried by the brass
E_s = Young's modulus of steel
E_b = Young's modulus of brass
b₁ | b₂ = width at the two ends
t = thickness
R_A | R_B | R = push of the supports
a | b = distance of the load from the two ends
γ = weight of each volume
W = whole weight
P_i = load of one part
A_i = area of one part
E_i = stiffness of one part
σ_i = stress of one part
α₁ = growth for each degree, the larger one
α₂ = growth for each degree, the smaller one
gap = free room at the end
A = area of the cross-section, mm²
δ = change of length, mm

## 5.2$
AsEs = area of the steel times its Young's modulus
σ_s = stress in the steel
σ_b = stress in the brass
! π40
d = diameter of the rod, mm
A_s = area of the steel
A_b = area of the brass
AbEb = area of the brass times its Young's modulus

## 5.2%
A₁E₁ = area times stiffness of the part you look at

## 5.2&
A₀ = area at the lower end
e = 2.718, the base of natural logarithms
γ = weight of each volume
x = distance along the bar
σ₁ | σ₂ = stresses in the two materials
E₁ | E₂ = Young's modulus of the two materials
A₁ | A₂ = areas of the two materials
P₁ | P₂ = load carried by each material
L₁ | L₂ = lengths of the two parts
α₁ | α₂ = growth of the two materials for each °C
μ = Poisson's ratio
L_i = length of each part

## 5.2$@How far must the bar
A₁ = area of the whole part
A₂ = area of the bored part
x = length that is bored

## 5.2$@Rails in summer
Δ = gap that is free

## 5.2@P = (α₁ − α₂)
A₁E₁ = area times stiffness of the first material
A₂E₂ = area times stiffness of the second material

## 5.2~
d = diameter at the distance x, mm
x = distance along the bar, mm
k = growth of the diameter for each mm of length
ε = strain
δ = change of length, mm
E₁ | E₂ = Young's modulus of the two materials
A₁ | A₂ = areas of the two materials
σ₁ | σ₂ = stresses in the two materials
P₁ | P₂ = the parts of the load that each material takes
A₁E₁ | A₂E₂ = area times stiffness of each material

## 5.3
d = a very small change of what follows: dV/dx is how much V changes for each metre
MC = bending moment at the point C, kN·m
RC = upward push of the support at C, kN
RB = upward push of the support at B, kN
RA = upward push of the support at A, kN
B | C = names of points along the beam
V = shear force, kN
M = bending moment, kN·m
M_max = largest bending moment
M_B = bending moment at B
x = distance along the beam
w = load per metre, kN/m
L = span, m
a = length of each overhang
s = distance between the supports
a | b = distance of the load from the supports; for overhangs, overhang and span
W = load at one place
# 0.0642 = 1/(9√3)
# 0.207 = (√2 − 1)/2
# 0.354 = 1/(2√2)

## 5.3$
! A AB ABCD
ΣF = sum of all forces

## 5.3%
R = reactions of the supports

## 5.3&
M₀ = moment applied to the beam

## 5.3~
A | B = the two supports
R_A | R_B = push of the two supports, kN
M_c = bending moment in the middle
M_s = bending moment over a support

## 5.4
d = depth of the beam, mm
b = width of the beam, mm
M = bending moment
I = second moment of area of the section, mm⁴
σ = bending stress, N/mm²
σ_max = largest bending stress, at the far edge
y = distance from the neutral axis, mm
y_max = distance from the neutral axis to the far edge
E = Young's modulus, N/mm²
R = radius of the curve the beam bends into
Z = section modulus, I divided by y_max
M_r = moment of resistance: the largest moment the section may carry
w = load the beam can carry, kN/m
D = width of the log, or whole depth of an I
B = whole width of an I
f = allowed stress
x = distance along the beam
L = span
T = a beam shaped like the letter T
# 1.18 = 4√π/6
# 1.2 = 96/80
! m

## 5.4$
! i A
ISJB = Indian Standard junior beam; the number is its depth in mm
R_A = push of the support at A
V = shear force

## 5.4%
S = shape factor
b_t = width of the timber
b_s = width of the steel
f_cr = stress at which concrete cracks

## 5.4&
σ_perm = allowed stress
σ_s = stress in the steel
σ_t = stress in the timber
m = E_s/E_t: how many times stiffer steel is than timber
NA = neutral axis
E_s = Young's modulus of steel
E_t = Young's modulus of timber
M_u | M_v = parts of the moment about the two principal axes
I_u | I_v = second moments of area about them
u | v = distances from the two principal axes
M_p = plastic moment
f_y = yield stress
Z_p = plastic section modulus
a = side of the square

## 5.4~
NA = neutral axis: the layer that keeps its length
θ = angle between the two sections
ε = strain
a = side of the square
d = diameter of the circle; for the pipe, the inner diameter
D = outer diameter
Z_sq = section modulus of the square
Z_circ = section modulus of the circle
A = area

## 5.5
τ = shear stress, N/mm²
V = shear force
Q = area beyond the layer times the distance of its centroid from the neutral axis
I = second moment of area of the whole section
b = width at that layer; for the channel, flange width
A = area beyond the layer
ȳ = distance of that area's centroid from the neutral axis
τ_max = largest shear stress
τ_avg = average shear stress
h = height of the section
e = distance of the shear centre from the web
t = thickness of the metal
NA = neutral axis
R = radius
x = depth below the top
y = distance from the neutral axis
d = depth
T = a beam shaped like the letter T
# 1.5 = 6/4: the largest stress is one and a half times the average
F = whole shear force in one flange, N

## 5.5$
τ_c = shear stress that the concrete can take by itself
τ_c,max = largest shear stress allowed

## 5.5%
τ_v = nominal shear stress
V_u = factored shear force
A = area of the section

## 5.5&
q = shear flow: shear force on each mm of length
B = width of the flange
t_w = thickness of the web

## 5.5~
y₁ = height of the cut above the neutral axis
σ = bending stress, N/mm²
M = bending moment
F = force
q = shear flow: shear force in each mm of the wall
s = distance from the tip of the flange

## 5.6
μ = Poisson's ratio: how much a thing gets thinner, compared with how much it gets longer
ε₂ = the smallest strain
ε₁ = the largest strain
E = modulus of elasticity: how stiff the material is, N/mm²
γ = shear strain: how much a right angle gets out of square
σ_x = direct stress on the x face
σ_y = direct stress on the y face
τ = shear stress on those faces
τ_xy = shear stress on those faces
σ_θ = direct stress on a plane turned by θ
τ_θ = shear stress on a plane turned by θ
θ = angle the plane is turned through
σ₁ = largest principal stress
σ₂ = smallest principal stress
τ_max = largest shear stress
C = centre of Mohr's circle: the average stress
R = radius of Mohr's circle
θ_p = angle to the principal plane
τθ = shear on the slant
ε_x | ε_y = strain in the two directions
σ = the one pull in the bar, N/mm²
ε = strain that the gauge reads

## 5.6$
x = the level direction
σ_z = stress through the thickness
ε_z = strain through the thickness
µ = millionths
σ = direct stress on the plane, N/mm²

## 5.6%
a = (σ_x − σ_y)/2
C = (σ_x + σ_y)/2, the centre of the circle
σ_{1,2} = the two principal stresses
ε_z = strain square to the plane
γ_max = largest shear strain

## 5.6&
σ_max = largest direct stress, counting zero across the plate
σ_min = smallest direct stress, counting zero across the plate
σ₃ = the third principal stress, zero in a thin plate
γ_xy = shear strain between x and y
ε₀ | ε₄₅ | ε₆₀ | ε₉₀ | ε₁₂₀ = strain read by the gauge at that angle

## 5.6~
A = area of the slanted face
x | y = the directions at right angles to the two faces
C = centre of Mohr's circle
R = radius of Mohr's circle
a = (σ_x − σ_y)/2
ε₀ = strain that the gauge at 0° reads
ε₄₅ = strain that the gauge at 45° reads
ε₉₀ = strain that the gauge at 90° reads
γ_xy = shear strain between x and y
σ = direct stress on the plane, N/mm²

## 5.7
τ = shear stress, N/mm²
σ = direct stress, N/mm²
σ₁ = the largest principal stress
σ₂ = the middle principal stress
σ₃ = the smallest principal stress
τ_y = shear stress at which the material yields
d = bolt diameter
σ₁ = the largest principal stress
σ₂ = the middle principal stress
σ₃ = the smallest principal stress
μ = Poisson ratio
P = pull in the bolt, kN
S = force across the bolt, kN
E = modulus of elasticity, N/mm²
# 0.5 = 1/2
# 0.577 = 1/√3

## 5.7$
! A D
σ_max = largest principal stress
σ_min = smallest principal stress
σ_eq | σ_e = the single pull that is as dangerous as all stresses together
h = depth of the section
V_d = design shear strength
γ_m0 = safety factor for yielding, 1.10
V = shear force on the bolt, kN

## 5.7%
V_p = shear force at which the web yields
A_v = area that takes the shear
f_yw = yield stress of the web
σ_i | σ_j = two of the three principal stresses
U = energy stored in each mm³
U_v = part of the energy that changes the volume
U_d = part of the energy that changes the shape

## 5.7&
M_e = the pure moment that would be as dangerous
T_e = the pure torque that would be as dangerous
M = bending moment
T = torque
f_yc = yield stress in compression
FoS = factor of safety

## 5.7~
U = strain energy in each unit of volume
U_v = part of it that changes the volume
U_d = part of it that changes the shape
σ_m = average of the three stresses
τ_y = shear stress at which the steel yields
σ_e = the single pull that is as dangerous as all stresses together
τ_max = largest shear stress
FoS = factor of safety
P = pull on the bolt
V = shear force on the bolt
d = diameter of the bolt

## 5.8
T = torque: the twisting moment
J = polar second moment of area: how well the shaft resists twisting
τ = shear stress; τmax is at the surface
τ_max = shear stress at the surface
r = distance from the centre
G = shear modulus of the material
θ = angle of twist, radians
L = length of the shaft
d = diameter of the shaft; for a spring, of the wire; for a tube, the inside diameter
P = power, W
N = speed, turns per minute
k = stiffness of the spring
D = diameter of the spring coil; for a tube, the outside diameter
n = number of coils
W = load on the spring
δ = how far the spring stretches
β = inner diameter divided by outer
T_i = torque of one part
G_i = stiffness of one part
J_i = J of one part
T_A | T_C = torque at the two ends
U = energy stored
a | b = distances of the torque from the two ends
L_A = length of the part next to A, m
L_C = length of the part next to C, m
J_A = polar second moment of the part next to A, mm⁴
J_C = polar second moment of the part next to C, mm⁴
A | C = the two fixed ends
# 32 = from adding up r² over the whole circle

## 5.8$
τ_allow = allowed shear stress
! m
A_m = area inside the middle line of the wall
Amtτ = area inside the wall × its thickness × the stress

## 5.8%
V_e = equivalent shear
V_u = factored shear
T_u = factored torsion
M_t = moment that stands in for the torsion
! Σ1
D = diameter of the coil or the outside diameter; in the code's formula, depth of the beam
b = width of the beam
k = stiffness of the spring; for a bored shaft, d/D

## 5.8&
Z_p = polar modulus, J/r_max
L_i = length of each part
G_i = shear modulus of each part
J_i = J of each part
V = volume of the shaft
q = shear flow: shear force on each mm of the wall
t = thickness of the wall
A_m = area inside the middle line of the wall
s = distance round the wall
k_i = stiffness of each spring
b = length of each thin strip
k_t = stiffness against twisting: torque for one radian
r_max = distance from the centre to the surface
! Σ1
k₁ | k₂ = stiffness of each of two springs, N/mm

## 5.8~
γ = shear strain at the surface
θ = angle by which the end turns
q = shear flow: shear force in each mm of the wall
t = thickness of the wall
A_m = area inside the middle line of the wall
s = distance round the wall
A = area

## 5.9
σ₁ = largest principal stress, N/mm²
σ₂ = smallest principal stress, N/mm²
σ = stress at the edge
P = the load
A = area of the section
M = bending moment
Z = section modulus
e = eccentricity: how far the load sits from the centre
b = width of the section in the direction of e
T = twisting moment
M_e = the pure bending moment that would do the same damage
T_e = the pure twisting moment that would do the same damage
M_x | M_y = moments about the two axes
I_x | I_y = second moments about them
D = outer and inner width
x | y = distance of the point from the middle
τ = shear stress, N/mm²
# 0.75 = 3/4: von Mises counts 3τ², and a torque gives half the stress (16T) that the same moment gives (32M), so 3 × (1/2)²
d = diameter of the shaft, or the inner width of a hollow section, mm

## 5.9$
σ_max = largest stress
σ_min = smallest stress
I = second moment of area

## 5.9%
Z_x | Z_y = section moduli about the two axes
e_x | e_y = distances of the load from the middle

## 5.9&
k = radius of gyration

## 5.9~
! a
σ₁ = largest direct stress
τ = shear stress
τ_max = largest shear stress
d = depth of the section; for the shaft, the diameter

## 5.10
d = a very small change of what follows
EI = flexural rigidity: Young's modulus times second moment of area
E = Young's modulus
I = second moment of area
y = deflection at a point
x = distance along the beam
M = bending moment at that point
V = shear force
δ = largest deflection
θ = slope at the end
W = point load
w = load per metre
L = span
a = length of the overhang
C₁ = number you find from the supports
R = push of the prop or spring
k = stiffness of the spring
a | b = distances of the load
U = energy stored
y′ = slope of the beam (first derivative of y)

## 5.10$
R_A = push of the left support, kN

## 5.10%
Δθ = change of the slope

## 5.10&
A | B = two points on the beam
a | b = distances of the load from the supports
W = point load
M = bending moment

## 5.10^
θ = slope at a point

## 5.10$@A load that isn't in the middle
C₁ | C₂ = constants of integration, found from the supports

## 5.10$@Is the kitchen beam
d = effective depth of the beam, mm

## 5.10@w only on the first a metres
a = length that is loaded, measured from the wall

## 5.10@δ = W a² (L + a)
a = length of the overhang

## 5.10~
C₁ | C₂ = constants, found from the supports
y″ = second derivative of y: how strongly the beam curves
R = push of the prop, kN

## 5.11
D = width of the column in the direction of e, mm
e = how far off the middle the load may be, mm
P = the load at which the column fails, when crushing and buckling are both counted, kN
P_E = Euler load: the load at which a perfect column buckles
E = Young's modulus
I = second moment of area, always the smaller one
I_min = the smaller second moment of area
L_e = effective length: the length that behaves like a pin-ended column
L = actual length
σ_E = stress in the column when it buckles
λ = slenderness ratio
k_min = smaller radius of gyration
k = radius of gyration
P_R = Rankine load: failure load allowing for crushing and buckling
P_c = crushing load
σ_c = crushing stress
α = Rankine's constant for the material
A = area of the section
σc = crushing strength
# 4.493 = the first solution of tan kL = kL, found by trial
# 0.699 = π/4.493
# 0.7 = 0.699, rounded

## 5.11$
d = diameter of the strut, mm
b = breadth of the column

## 5.11%
l = length of the column
l_e = effective length of the column
e_min = smallest distance off the middle to be allowed for

## 5.11&
d = diameter of the column

## 5.11~
y = how far the column has bent sideways
x = distance along the column
M = bending moment
A | B = constants, found from the ends; in Rankine's formula, A is the area
k = √(P/EI); in Rankine's formula, the radius of gyration
n = number of half waves
y″ = second derivative of y: how strongly the column curves
L_e = effective length
P = load on the column, N

## 5.12
E = modulus of elasticity: how stiff the material is, N/mm²
μ = Poisson's ratio: how much a thing gets thinner, compared with how much it gets longer
εl = strain along the length of the tank
p = pressure inside, N/mm²
d = inside diameter
L = length of pipe considered
t = wall thickness
σ_h = hoop stress, round the pipe
σ_l = longitudinal stress, along the pipe
τ_max = largest shear stress
σ_r = radial stress, through the wall
σ_θ = hoop stress at radius r
σ = stress in the wall of a sphere
r = distance from the centre
A | B = constants found from the pressure at the two faces
Δd = how much wider it gets
ΔL = how much longer it gets
η = strength of the seam compared with the plate

## 5.12$
G = shear modulus
ρg = weight of 1 m³ of water, 9.81 kN
ρgh = pressure at the depth h
h = height of the water
! Lamé
σ = allowed hoop stress, N/mm²

## 5.12%
V = volume
δV = growth of the volume
! Lamé

## 5.12&
η_l = strength of the seam along the pipe, compared with the plate
η_c = strength of the seam around the pipe, compared with the plate
ε_h = strain around the pipe
ε_l = strain along the pipe
ε_v = strain of the volume
ε = strain of the ball's skin
r₁ = inner radius
r₂ = outer radius
p_i = pressure inside
p_o = pressure outside
σ_θ,max = largest hoop stress, at the inner face

## 5.12$@The new water main
p = pressure of the water, N/mm²
γ_w = unit weight of water, 9.81 kN/m³
h = height of the water in the tank above the main, m
t = thickness of the wall, mm
d = inner diameter, mm
σ = allowed stress in the wall, N/mm²

## 5.12@with the strength η of the seam
σ = allowed stress, N/mm²

## 5.12~
V = volume of the cylinder
δV = growth of the volume
ε_v = volumetric strain
ε_d = strain of the diameter
ε_h = hoop strain
ε_L | ε_l = strain along the length
L = length of the cylinder

## 6.1
D_s = degree of static indeterminacy: how many forces are left over after using every equation
m = number of members
r = number of support reactions
j = number of joints
r_r = number of releases, such as internal hinges
D_k = degree of kinematic indeterminacy: number of unknown movements
n = number of members at that hinge
Σ = add up all the hinges

## 6.1&
C = number of closed loops

## 6.1~
N = axial force at the cut
V = shear force at the cut
M = bending moment at the cut
ΣF_x = sum of the forces sideways
ΣF_y = sum of the forces upward

## 6.2
B | C = names of joints
V = vertical reaction
H = horizontal thrust at the base
w = load per metre, kN/m
L = span, m
h = height of the frame
M = bending moment in the frame
M₀ = moment a simple beam of the same span would have
y = height of the point above the base
V_B | V_C | V_D = upright reactions
H_A | H_D = sideways reactions
A = the left foot
M_A = moment at the fixed end A, kN·m
V_A = upright push of the support A, kN

## 6.2$
R = push of each support, kN

## 6.2&
! a

## 6.2$@The canopy in the bazaar
! A B C
RC = push of the roller at C
L_AB = length from A to B

## 6.2~
x = distance from the left knee, m
V_A | V_B = upright reactions of the two supports, kN
C = the hinge at the top

## 6.3
U = strain energy stored
N = force in the member from the real loads
n = force in the member from a 1-unit load placed where you want the movement
L = length of the member
A = its cross-section area
E = Young's modulus
EI = flexural rigidity
I = second moment of area
M = bending moment from the real loads
m = bending moment from the 1-unit load
x = distance along the member
δ = the movement you want
δ_v = movement downward
δ_h = movement sideways
P = load at the tip
a = length of the arm
h = height of the post
α = expansion for one degree
ΔT = change of temperature
∂ = differentiate, keeping everything else the same
M₀ = moment put on at a point
θ = angle by which a point turns
G = shear modulus
J = torsion constant
k = shape factor for shear, 1.2 for a rectangle
T = twisting moment
V = shear force
R = radius of the curved piece
δ_PQ = movement at P caused by Q
δ_QP = movement at Q caused by P
AB | AC | BC = the three members of the triangle
C = its top
Q = the second load
dθ = a very small angle
b = distance of the load from the far end, m

## 6.3$
y = height above the foot, m
P = the load, kN

## 6.3%
W = load on each metre, or at the tip

## 6.3&
δ_i = movement at the place i
P_i = load at the place i
θ_i = turning at the place i
M_i = moment at the place i
δ_ij | δ_ji = movement at the first place from a unit load at the second
G = shear modulus
J = polar second moment of area
V = shear force
T = torque
k = shape factor for shear
R = an extra reaction that statics alone can't find

## 6.3$@Change the places
! A
a = distance of the load from the left support, m

## 6.3@P δ_PQ = Q δ_QP
P = the first load

## 6.3@beam of L = 6 m
L = span, m
P = the load, kN

## 6.4
M_A | M_B | M_C = moments at the three supports
L₁ | L₂ = the two spans
A₁ | A₂ = area of each span's bending moment diagram, taken as a simple beam
x̄₁ | x̄₂ = distance of that area's centroid from the outer support
R_A | R_B | R_C = reactions at the three supports
w = load per metre
W = point load
L = span
a | b = distance of the load from each end
M = moment caused by the settlement
EI = flexural rigidity
E = Young's modulus
I = second moment of area
Δ = settlement: how far the support sinks
UDL = uniformly distributed load
R = force in the prop
δ₀ = movement without the prop
k = stiffness of the spring; in the truss: force in a member from a force of 1 in the extra member
X = force in the extra member
N = force in a member without the extra one
A = area of the member
U = energy stored
D_s = number of extra forces
D_k = number of unknown movements
w₁ = load per metre on the first span
w₂ = load per metre on the second span
# 1.25 = 10/8

## 6.4$
! B C ABC
! A
M = moment at the end

## 6.4%
f = flexibility: movement from a unit force
R = the extra force
M₀ = turning load in the middle of the span
A = area of a member's cross-section

## 6.4&
Δ_iL = movement of the released point i from the loads
f_ij = movement at i from a unit force at j
R_j = the extra force at j
x̄ = distance of the centroid of the moment diagram from the outer support
A = area of the moment diagram of the simple beam
UDLs = loads spread evenly

## 6.4@X = −Σ(N k L/AE)
L = length of each member

## 6.4@added over all members @@ missing length = X
L = length of each member
a = side of the square

## 6.4@at the wall: M
M = moment at the wall

## 6.4@without the prop, W = 8 kN
a = distance of the prop from the wall, m

## 6.4~
A | B | C = the supports
FEM = fixed-end moment: moment at an end that can't turn
M = moment at the end
S = the shape of the letter S
Δ = how far one end sinks

## 6.5
FEM = fixed end moment: the moment at the end of a beam whose ends can't turn at all
I = moment of inertia: how well the shape of the section resists bending
E = modulus of elasticity: how stiff the material is
A | C = names of supports
BC = the part of the beam from B to C
AB = the part of the beam from A to B
k_BA | k_BC = stiffness of each member at joint B
EI = flexural rigidity
DF = distribution factor: each member's share of the moment
M_A = final moment at A
M_B = final moment at B
R_A | R_B | R_C = reactions
M_AB = moment at end A of member AB
M_BA = moment at end B of member AB
FEM_AB | FEM_BA = fixed-end moment: the moment there if both ends were clamped
θ_A | θ_B = rotation of each end
Δ = how far one end has moved sideways or sunk
ψ = that movement divided by the length
L = length of the member
FEM′ = fixed-end moment when the far end is hinged
M_BC | M_CB | M_CD | M_DC = moments at the ends of the members
θB | θC | θA = rotation of the joints
P = push at the top
B = the joint in the middle
w = load per metre
W = single load in the middle, kN

## 6.5$
! O OA OB OC
MOA | MOB | MOC = moment that each member takes at the joint O

## 6.5&
k = stiffness of a member at the joint
θ = how far a joint turns, radians

## 6.5$@Three members at one joint
M = moment that a member takes, kN·m
k = stiffness of a member at the joint

## 6.5~
A | B = the two ends of the member
θ = turning of a joint, in radians
k = stiffness: moment that turns the end by 1 radian
Δ = how far one end moves sideways

## 6.6
I = second moment of area
x = distance from the wall, m
f_BB = how far 1 kN at B lifts B, m
B | C = names of joints
EI = flexural rigidity
L = length of the member
A = area of the bar
E = Young's modulus
c = cos θ, where θ is the bar's angle
s = sin θ, where θ is the bar's angle
θ = angle of the bar
K = stiffness matrix of the whole structure
Δ = list of unknown joint movements
F = list of loads at the joints
θ_B = rotation at B
θ_C = rotation at C
M_A = moment at A
M_B = moment at B
M_C = moment at C
v₁ = movement of the first end
v₂ = movement of the second end
θ₁ = rotation of the first end
θ₂ = rotation of the second end
f₁₁ | f₂₂ | f₃₃ | f₂₃ | f₃₂ = flexibilities: movement at the first number from a force 1 at the second
k₁₁ | k₂₂ | k₃₃ | k₂₃ | k₃₂ = stiffnesses: force at the first number for a movement 1 at the second
R_B | R_C = reactions
AE = stiffness of the member along its length
k = stiffness matrix of one member: the forces at its ends for movements of 1

## 6.6$
ΣFEM = sum of the fixed-end moments at a joint
K₁₁ = moment or force at the first joint for a unit movement at the first
K₁₂ = moment or force at the first joint for a unit movement at the second
K₂₁ = moment or force at the second joint for a unit movement at the first
K₂₂ = moment or force at the second joint for a unit movement at the second
a = EI θ_B, one of the two unknowns
b = EI θ_C, one of the two unknowns
v = upright movement of the top

## 6.6%
f_ij = movement at i from a unit force at j
k_ij = force at i for a unit movement at j

## 6.6&
k = stiffness; [k] is the table of all stiffnesses
f = flexibility; [f] is the table of all flexibilities
K = stiffness table of the whole structure
F = forces at the joints
Δ = movements of the joints

## 6.6$@The panchayat beam
! A
θ = turning of the joints, radians

## 6.6~
f = flexibility: movement from a unit load
f₁₁ | f₁₂ | f₂₁ | f₂₂ = movement at the first place from a unit load at the second
k = stiffness
k₁₁ | k₁₂ | k₂₂ = force at the first place for a unit movement at the second
u = movement of the end along x
v = movement of the end along y
x | y = the two directions
det = determinant: f₁₁ f₂₂ − f₁₂ f₂₁
c = cos θ
s = sin θ

## 6.7
! A
RA = upward push of the support at A, kN
C = the point of the beam that you're looking at
M = bending moment at C
V = shear force at C
a = distance of C from the left support
L = span
IL = influence line
P = wheel load
R_B = reactions
x = place of the load
B = the other support
w = load on each metre, kN/m
R_A = upward push of the support at A, kN
W = whole load of the lorry, kN
e = distance from the axle to the centre of the whole load, m

## 6.7$
! A
x̄ = distance of the centre of the loads from the first axle
W = load of one axle
ΣW = load of all axles

## 6.7%
x = distance of the load from the support
e = distance from the load to the resultant
ILD = influence line diagram
! Müller

## 6.7$@The worst place
M = bending moment under the 100 kN axle
x = distance of the load from the first axle

## 6.7@M = RA × distance @@ M = 47.9 kN
M = bending moment under the axle, kN·m

## 6.7~
R = resultant of all the loads, kN
P_k = the load you look at
e = distance from that load to the resultant, m
A | B = the two supports
W = a load, kN
C = moment of the loads on its left, which doesn't change
ILD = influence line diagram
R_A = push of the support A
x = distance of the load from A, m
L = span, m
M = bending moment under the load P_k

## 6.8
y = height of the arch at distance x
h = rise of the arch
x = distance from the left end
L = span
H = horizontal thrust, or horizontal pull in a cable
w = load per metre
M = bending moment in the arch
M₀ = moment a simple beam of the same span would have
V_A | V_B = vertical reactions
M_P = moment under the load
d = sag of the cable
V = vertical reaction at the support
T_max = largest tension in the cable, at the support
N = push along the arch
S = shear across the arch
θ = slope of the arch
R = radius of the circle
W = one load
ds = a small piece of the arch
α = expansion for one degree
T = rise of the temperature
EI = flexural rigidity
B = the right foot, or the right tower
A = the left support

## 6.8$
P = the load, kN; also the point of the arch where it stands
a = H/w, a length that describes the cable

## 6.8%
T_min = smallest pull in the cable

## 6.8&
Q = shear across the arch

## 6.8@x/(20 − x) @@ H = w x²/(2
x = distance of the lowest point from the higher tower, m

## 6.9
f = natural frequency: how often it swings by itself in a second, Hz
r = forcing frequency divided by natural frequency
DMF = dynamic magnification factor: how many times bigger the movement is than under a steady load
ζ = damping ratio
TR = transmissibility: share of the machine's force that reaches the floor
f_n = natural frequency, Hz
ω = forcing frequency, rad/s
ω_n = natural frequency, rad/s
ω₁ = first natural frequency, rad/s
ω₂ = second natural frequency, rad/s
T₁ = first period, s
T₂ = second period, s
x = movement
ẍ = acceleration
ẋ = velocity
c = damping coefficient
F₀ = size of the repeating force
t = time
T = time of one swing
k₁ | k₂ = stiffness of the two springs
x_m = largest movement
EI = bending stiffness
L = height of the post
# 0.618 = √[(3 − √5)/2]
# 1.618 = √[(3 + √5)/2]
k = stiffness of the spring, the post or each storey
m = mass that swings; in the building, of each floor

## 6.9%
Δf = width of the peak, between the two frequencies at 0.707 of its height
ω = natural frequency, rad/s

## 6.9&
φ = angle by which the movement lags; in {φ}, the shape of a mode
f₁ | f₂ = the two frequencies at which the swing is 0.707 of its largest value
K = table of the stiffnesses
M = table of the masses
k₁ | k₂ = stiffness of the two storeys

## 6.9$@The mill floor
f = rhythm of the machine, Hz

## 6.9$@The two rhythms of the new school
! N

## 6.9@ω = √(k/m) @@ k = 3EI/L³ @@ 32 kg on a spring @@ x = x_m sin
ω = natural frequency: how fast it swings by itself, rad/s

## 6.9~
X = size of the swing
φ = angle by which the movement lags behind the force
m₁ | m₂ = masses of the two floors
k₁ | k₂ = stiffness of the two storeys
φ₁ = movement of the first floor in one mode
φ₂ = movement of the second floor in one mode
ω₁ | ω₂ = the two natural frequencies

## 7.1
K_a = active earth pressure coefficient: share of the soil's weight that pushes sideways on the wall
K_p = passive earth pressure coefficient, when the wall is pushed into the soil
K₀ = the coefficient when the wall does not move
φ = friction angle of the soil
φ′ = effective friction angle
P_a = total push on each metre of wall, kN
γ = unit weight of the soil, kN/m³
H = height of the wall, m
p = pressure on the wall at one depth
z = depth
q = load on the surface, kN/m²
γ_w = unit weight of water
γ_sat = saturated unit weight
σ′ = effective weight of the soil above
c = cohesion
p_a = active pressure at a depth
p_p = passive pressure at a depth
z₀ = depth of the crack
PI = plasticity index
OCR = overconsolidation ratio
β = slope of the ground behind the wall
δ = friction angle between wall and soil
D = depth of the sheet below the bottom of the pit
F = factor of safety
Σ = add up all layers
γ′ = unit weight of the soil under water (saturated − water)
μ = friction coefficient below the wall
W = weight of the wall for each metre, kN

## 7.1$
P = push on each metre of the wall, kN
x̄ = distance of the weight from the toe
B = width of the base
ρ = density of the clay, kg/m³

## 7.1%
W = weight of the wall for each metre, kN
μ = friction coefficient below the wall
DL = dead load
LL = live load
θ = angle of the sliding plane

## 7.1&
H_c = depth of a cut that stands without support
z_c = depth of the cracks
h = height of the water

## 7.1@weight of the wedge, for each @@ P = K_a × ½ γ H² @@ the angle between W and R @@ each side divided by the sine
W = weight of the wedge for each metre of wall, kN
P = push of the wall on the wedge, kN
R = push of the soil below the plane on the wedge, kN
θ = angle of the plane that you try
δ = friction angle between wall and soil

## 7.1~
σ_v = upright pressure in the soil, kPa
σ_h = sideways pressure in the soil, kPa

## 7.2
φ = friction angle of the soil
q_d = ultimate bearing capacity: pressure at which the soil fails, kPa
c = cohesion
N_c = bearing capacity factor for cohesion, from a table
N_q = bearing capacity factor for the soil beside the footing, from a table
N_γ = bearing capacity factor for friction below it, from a table
s_c = shape factor for the first part of the formula
s_q = shape factor for the second part of the formula
s_γ = shape factor for the third part of the formula
d_c | d_q | d_γ = depth factors
i_c | i_q | i_γ = factors for a sloping load
q = weight of soil above the base level, kPa
B = width of the footing, m
γ = unit weight of the soil, kN/m³
W′ = water table factor: 1 if deep, 0.5 if at the base
q_u = ultimate pressure
q_nu = net ultimate pressure
q_n = net pressure
q_g = gross pressure
q_ns | q_ps | q_s | q_a = see the table of names
D_f = depth of the footing
L = length of the footing
P = load of the column
F = factor of safety
γ′ = submerged unit weight
c_u = undrained cohesion
e_x | e_y = distance of the load from the middle
S_f = settlement of the footing
S_p = settlement of the plate
B_f = width of the footing
B_p = width of the plate
N = corrected blow count
S_a = allowed settlement, mm
C_w = factor for the water table
D_w = depth of the water table
S = settlement
μ = Poisson's ratio
E = elastic modulus of the soil
I = factor for shape and stiffness
c_m | φ_m = reduced values for local shear
D = depth of the footing
d = depth factor

## 7.2$
γ_d = dry unit weight of the soil

## 7.2%
K_a = active earth pressure coefficient
WT = water table
q = weight of the soil beside the footing on each m²; in the formulas with S_a or I, the pressure of the building
N′ = corrected blow count

## 7.2&
N′ = bearing capacity factors for local shear
φ′ = reduced friction angle
α = slope of the load from the vertical, degrees
B′ = width that counts
e = distance of the load from the middle
E_s = elastic modulus of the soil
s_i = immediate settlement
s_f = settlement of the footing
s_p = settlement of the plate
I_f = influence factor for shape and stiffness
N_φ = tan²(45° + φ/2)
N = blow count (SPT)
! SPT

## 7.2@S = q B (1 @@ 1 − μ² = 1 − 0.3²
q = net pressure under the footing, kN/m²

## 7.2@single footings: q = 0.44 @@ N = 20 blows @@ q = 0.714
q = allowed pressure on the ground, kN/m²

## 7.2~
σ₃ = smallest principal stress
K_a = active pressure coefficient
K_p = passive pressure coefficient
D_f,min = least depth
q = pressure under the footing

## 7.3
B = side of the square block that the group of piles makes, from outer edge to outer edge, m
σ = vertical stress in the sand beside the pile, kN/m²
Q_u = ultimate load of the pile, kN
Q_b = load carried at the tip
Q_s = load carried by friction along the shaft
q_b = bearing pressure at the tip
A_b = area of the tip
f_s = friction on each square metre of shaft
A_s = surface area of the shaft
d = pile diameter
s = spacing of the piles: from the middle of one pile to the middle of the next, m
θ = the angle whose tangent is d/s, in degrees
η = group efficiency: how much of the single-pile capacity each pile keeps
σ_v = effective vertical stress at the tip, kN/m²
σ_m = average effective vertical stress along that piece of shaft
N_q = bearing capacity factor for the tip, from φ
K = sideways pressure of the sand on the shaft/vertical stress
δ = friction angle between pile and sand
φ = friction angle of the sand
γ = unit weight of the soil, kN/m³
N = SPT blow count at the tip
N_av = average blow count along the shaft
L = length of the pile, m
α = share of the cohesion that sticks to the shaft
c_u = undrained cohesion of the clay, kN/m²
c_u′ = cohesion at the level of the bulb
c_av = average cohesion along the shaft
D_b = diameter of the bulb
W = weight of the pile, kN
H = fall of the hammer, cm
C = extra movement that stands for the lost energy, cm
η_h = efficiency of the hammer
η_b = efficiency of the blow
Q_uplift = load that pulls the pile out, kN
Q_safe = safe load of the pile, kN
F = factor of safety: the load at which the pile gives way, divided by the safe load
n = piles in a row
m = number of rows

## 7.3$
W = weight of the pile, kN
s = spacing of the piles: from the middle of one pile to the middle of the next, m
N_c = bearing capacity factor, 9 for a pile
b = side of the square pile

## 7.3%
W = weight of the hammer; for a pile that is pulled: weight of the pile, kN
N_c = bearing capacity factor for cohesion, 9 for a deep block
B = width of the group of piles
L = length of the group; for one pile: its length
D = depth of the piles
ENR = the formula of the journal Engineering News
H = fall of the hammer, mm
C = extra movement for the lost energy, mm
Q = load at which the whole group sinks as one block

## 7.3&
W = weight of the hammer, kN
s = movement of the pile for one blow, mm
c̄_u = average undrained cohesion along the shaft
σ′_v = effective vertical stress
β = K tan δ
Q_a = safe load, kN
S = movement of the pile for one blow, mm
D = length of the pile in the group formula
N = number of piles
E = Young's modulus of the pile
I = second moment of area of the pile
k = stiffness of the soil: constant with depth
n_h = stiffness of the soil: growing with depth
H = fall of the hammer, mm
C = extra movement for the lost energy, mm

## 7.3$@A pile for the water tower
F = safety: the load at which the pile gives way, divided by the safe load

## 7.3$@How long must the pile be
F = safety: the load at which the pile gives way, divided by the safe load

## 7.3$@What the hammer tells you
W = weight of the hammer, kN
s = movement of the pile for one blow, mm

## 7.3@(s + C @@ W H = Q s @@ (5 blows)
W = weight of the hammer, kN
H = height from which the hammer falls, cm
s = distance the pile moves down for one blow, cm
Q = resistance of the soil against the pile, kN
C = extra distance that stands for the lost energy, cm; fixed for each kind of hammer

## 7.3@(s + C/2)
C = distance by which the pile, its cap and the soil spring back after the blow, cm

## 7.3@B = (n − 1) s + d
B = side of the block, from outer edge to outer edge, m
n = number of piles in one row
s = spacing: from the middle of one pile to the middle of the next pile in the row, m
d = diameter of one pile, m

## 7.3@one by one = number @@ as one block = c_u × 4 B
α = share of the cohesion that sticks to the pile, because concrete slides on clay
c_u = undrained cohesion of the clay around the piles, kN/m²
d = diameter of one pile, m
L = length of the piles in the clay, m
B = side of the block, from outer edge to outer edge, m

## 7.3~
s = spacing of the piles
d = diameter of a pile
θ = tan⁻¹(d/s), in degrees
m = number of rows
n = number of piles in a row

## 7.4
H = height of the slope, m
γ = weight of one cubic metre of the soil, kN/m³
Sn = stability number, read from a chart
x = sideways distance from the centre of the slip circle to the weight, m
F = factor of safety against sliding
c_u = undrained strength of the clay, kPa
L_a = length of the slip arc, m
R = radius of the slip circle, m
W = weight of the sliding soil
d = sideways distance of that weight from the centre of the circle
φ = friction angle of the soil
β = angle of the slope
γ′ = submerged unit weight
γ_sat = saturated unit weight
c = cohesion
H_c = thickness that just stands
ΣN = sum of the parts that press on the curve
ΣT = sum of the parts that pull along the curve
N | T = the two parts of a strip's weight
α = slope of the curve under the strip
S_n = Taylor's stability number
φ_w = reduced angle after the water is let out
G = specific gravity of the grains
e = void ratio
τ = shear stress at the point, kN/m²
c′ = cohesion of the grains alone
φ′ = friction angle of the grains alone
σ′ = effective stress, kN/m²

## 7.4$
γ_w = unit weight of water
! m
φ_u = friction angle without drainage

## 7.4%
γ_w = weight of 1 m³ of water, 9.81 kN

## 7.4&
z = depth of the slip surface
u = pore water pressure
θ = angle at the centre of the slip circle, radians
l = length of the slip surface under one slice
c′ = cohesion of the grains alone
φ′ = friction angle of the grains alone
R = radius of the slip circle
d = sideways distance of the weight from the centre

## 7.4@F = what holds/what pulls
F = safety against sliding
W = weight of the piece of soil
N = part of the weight that presses on the slope
T = part of the weight that pulls down the slope
φ = friction angle of the soil
β = angle of the slope

## 7.4~
z = depth of the slice
W = weight of the slice
σ = pressure at right angles to the slope
τ = shear stress along the slope
u = pore water pressure
γ_w = unit weight of water
γ_sat = unit weight of the wet soil

## 7.5
x̄ = distance of the combined load from column 1
L = length of the footing
B = width of the footing
q_n = net pressure on the soil
P = weight of the building
A = area of the raft
γ = unit weight of the soil
D_f = depth of the raft
N_c = Skempton's factor
q = pressure of the building on the ground, kN/m²
c_u = undrained cohesion of the clay, kN/m²
F = safety factor
M = bending moment, kN·m

## 7.5$
P₂s = load of the second column × distance between the columns
P = load of each column, kN
q_a = allowed pressure on the ground, kN/m²

## 7.5%
a = how far the footing sticks out beyond the first column
q_d = pressure under the daily load
δ = difference of the settlements
L = length of the footing; in δ/L, distance between the columns
A = area of the footing
P₁ | P₂ = loads of the two columns
q_a = pressure that the soil may take
s = distance between the two columns

## 7.5&
L/H = length of the building divided by its height

## 7.5~
P₁ | P₂ = loads of the two columns
s = distance between the columns
a = how far the footing sticks out beyond column 1
q_a = allowed pressure on the ground, kN/m²
P = load of each column, kN

## 8.1
D = depth of the whole section, mm
σ_cbc = permissible bending stress in concrete, N/mm²
σ_st = permissible tension in steel, N/mm²
m = modular ratio: how many times stiffer steel is than concrete
k = depth of the neutral axis divided by d
j = lever arm divided by d
R = moment of resistance factor: moment = R × b × d²
b = width of the beam
x = depth of the neutral axis
x_c = depth of the neutral axis when both materials reach their limit together
A_st = area of tension steel
d = effective depth: top of the beam to the centre of the steel
θ = creep coefficient
f_ck = characteristic strength of the concrete
f_y = yield strength of the steel
E = modulus of elasticity of the concrete
ȳ = depth of the neutral axis before the concrete cracks
I = second moment of area
M_cr = moment at which it cracks
M = bending moment
Q = M/(b d²) of the balanced section
σ_cc = permissible straight compression
σ_sc = permissible push in the steel
f_cr = pull at which the concrete cracks, N/mm²
y = distance from the neutral axis to the edge, mm

## 8.1%
k_c = depth of the neutral axis divided by d, when both reach their limit together

## 8.1&
E_c = Young's modulus of concrete
E_s = Young's modulus of steel
R = ½ σ_cbc k j: moment = R b d²

## 8.1~
ε_c = strain of the concrete at the edge
ε_s = strain of the steel
E_c = Young's modulus of concrete
E_s = Young's modulus of steel
k_c = depth of the neutral axis divided by d, when both reach their limit together

## 8.2
C = total push in the concrete
T = total pull in the steel
b = width of the beam
d = effective depth: top of the beam to the centre of the steel
x_u = depth of the neutral axis at failure
x_u,max = largest depth allowed, so that the steel yields first
A_st = area of tension steel
E_s = Young's modulus of steel, 2 × 10⁵ N/mm²
M_u = factored moment; for a given beam, the moment it can resist
M_u,lim = the most the section can resist with tension steel only
l | L = span of the beam
A_st,lim = steel area at which xu is exactly at its limit
A_st,min = least steel area
l_0 = distance between the points where the moment is zero
D_f = thickness of the slab (flange)
d′ = depth of the top steel below the top of the beam
z = lever arm: distance between C and T
y_f = reduced slab thickness that has the full stress
w_u = factored load on each metre of the beam
σ = standard deviation
D = total depth of the beam
f_sc = stress in the top steel
b_f = effective width of the flange
b_w = width of the web
l₀ = distance between the points where the moment is zero
f_s = stress in the steel in daily use, N/mm²
x = depth of the neutral axis, mm
w = load on each metre, kN/m
# 0.87 = 1/1.15, where 1.15 is the safety factor of the steel
# 0.36 = average push in the concrete over the depth x_u, as a share of f_ck
# 0.42 = how deep the push acts, as a share of x_u
# 0.5 | 4.6 = from solving the quadratic equation for A_st; 4.6 = 4/0.87
# 0.149 = 0.36 k (1 − 0.42 k) with k = x_u,max/d = 0.53
# 0.138 = the same with k = 0.48
# 0.133 = the same with k = 0.46
# 0.446 = 0.67/1.5: 0.67 turns cube strength into strength in the beam, 1.5 is the safety factor

## 8.2$
! a

## 8.2%
A_sc = area of the top steel
M_cr = moment at the first crack
f_cr = pull at which concrete cracks in bending, 0.7√f_ck

## 8.2@T with b = 1000 mm
b = width of the slab that is really there, mm

## 8.2@beam at the edge (L)
L = shape of a beam at the edge, with the slab on one side

## 8.2@beam with slab on both sides (T) @@ T alone: b_f
T = shape of a beam with the slab on both sides
L = shape of a beam at the edge, with the slab on one side
b = width of the slab that is really there, mm

## 8.3
τ_v = shear stress in the beam
V_u = factored shear force
b = width of the beam
d = effective depth
p_t = tension steel as a percentage of b × d
τ_c = shear stress the concrete can take by itself
V_us = shear the stirrups must carry
s_v = spacing of the stirrups
A_sv = area of one stirrup (all its legs)
L_d = development length: how far a bar must run to be gripped fully
φ = diameter of the bar
σ_s = stress in the bar
τ_bd = bond stress the concrete can give
V_e = equivalent shear, with torsion included
T_u = factored torsion
M_t = the extra bending moment that stands in for the torsion
D = overall depth
τ_c,max = largest shear stress allowed
α = slope of the leaning bars
β = angle between top and bottom of the beam
M₁ = moment that the bars at the support can take
V = shear at the support
L₀ = length of the bar beyond the middle of the support
M_e = equivalent moment
b₁ = distance between the corner bars, sideways
d₁ = distance between the corner bars, upright
f_y = yield strength of the steel
M_u = factored moment
# 0.87 = 1/1.15, where 1.15 is the safety factor of the steel

## 8.3$
τ_ve = equivalent shear stress, with torsion

## 8.3&
M_e1 = equivalent moment for the steel on the pulled face
M_e2 = equivalent moment for the steel on the pressed face
A_s = area of the tension steel
k = factor for thin slabs

## 8.3~
! A

## 8.4
w = load per square metre, before the 1.5 load factor
w_u = load per square metre, after the 1.5 load factor
M_u = factored moment per metre width
A_st = steel area per metre width
L = span
d = effective depth
w_x = share of the load carried by the short span
l_x = short span
l_y = long span
M_x = moment in the short direction
M_y = moment in the long direction
r = long side divided by short side
α_x | α_y = moment coefficients
α = one of the two coefficients
M = moment on each metre of width
m = moment that the steel can take on each metre
R = radius of the slab
D = thickness of the slab
l = span, mm or m
b = width of the strip, 1000 mm
V_u = factored shear, kN
τ_v = shear stress in the slab, N/mm²
τ_c = shear stress that the concrete can take, N/mm²
f_s = stress in the steel under the everyday load, N/mm²
W = whole load on one panel, with the factor 1.5, kN
l_n = clear span between the columns, m
M₀ = the whole moment that one direction of the panel must carry, kN·m

## 8.4$
γ_f = safety factor of the load, 1.5
MF = factor for the allowed span/depth, from the steel stress

## 8.4%
β_c = short side of the column divided by its long side
HYSD = high yield strength deformed bars
φ = diameter of the bar

## 8.4&
M₀ = total moment of one panel
l_n = clear span between the columns
k_s = factor for the shape of the column
W = whole load on the panel

## 8.4~
x = the short direction
y = the long direction
EI = stiffness of a strip

## 8.5
α = a power between 1 and 2 that depends on how much load the column carries
e = how far off the middle the load may be, mm
φ = diameter of the main bars
l_ex = effective length of the column
D = width of the column in the direction in which it bends
e_min = smallest distance off the middle that must be allowed for, mm
l = free length between the floors, mm
P_u = factored load the column can carry
A_c = area of concrete
A_sc = area of steel
M_ux | M_uy = bending moments in the two directions
M_ux1 | M_uy1 = the most the column could take in each direction alone
α_n = exponent that depends on how heavily the column is loaded
P_uz = strength in pure compression
l_e = effective length
M_add = extra moment from bending out
A_g = whole area of the column
A_core = area inside the spiral
f_ck = strength of the concrete
f_y = yield strength of the steel
ε = strain at the edge that is pressed most
b = width of the column
M_u = factored moment
# 500 | 30 = the code allows for a column that is out of line by 1/500 of its length and 1/30 of its width
# 20 = the least, in mm
# 0.4 = 0.9 × 0.45, rounded: concrete, less 10 % for the load being a little off the middle
# 0.67 = 0.9 × 0.75: the same for steel; in 0.67 f_ck it turns cube strength into column strength
# 0.05 = 5 % of the width
# 1.5 = safety factor of the concrete
# 1.15 = safety factor of the steel
# 0.446 = 0.67/1.5
# 0.45 = 0.446, rounded
# 0.87 = 1/1.15
# 0.002 = strain at which concrete under straight push gives way
# 0.75 = share of f_y that Fe415 has reached at that strain
# 0.9 = 1 less 10 %
k = factor for a column that isn't fully loaded
P_b = load at the balanced point of the curve, where the concrete is crushed just as the steel yields, kN

## 8.5&
A_k = area of the core inside the spiral
M_a = extra moment from bending out
k = reduction factor
P_b = load at which steel and concrete reach their limits together

## 8.6
τ = shear stress, N/mm²
d = effective depth
V_u = factored shear force
τ_v = shear stress
τ_c = shear stress the concrete can take by itself
K_a = active earth pressure coefficient
D = depth in the ground
q = allowed pressure on the ground
γ = unit weight of the soil
k = factor for the shape of the column
L_d = development length: the bar must reach so far to be held, mm
τ_bd = bond stress, N/mm²
b = width of the footing, mm
φ = diameter of the bar, mm
P = working load of the column, kN
P_u = factored load of the column, 1.5 P, kN
B = side of the footing, m
c = overhang: how far the footing sticks out beyond the column, m
q_u = net pressure: factored load divided by the area of the footing, kN/m²
M_u = factored moment at the face of the column, kN·m
A_st = area of the steel, mm²
f_ck = strength of the concrete, N/mm²
f_y = yield stress of the steel, N/mm²
A₁ = area over which the load has spread inside the footing
A₂ = area of the column
p = pressure on the ground at the edge, kN/m²
A = area of the footing, m²
M = moment that the column brings, kN·m
Z = section modulus of the area of the footing, m³
e = distance of the load from the middle, m

## 8.6$
c = how far the footing sticks out beyond the column, m
M_u,lim = the most the section can resist with steel on one side
D = whole thickness of the footing, mm
q_a = allowed pressure on the ground, kN/m²

## 8.6%
B_c = how far the footing sticks out beyond the column
P = load of the column
q_a = allowed pressure on the ground
b_0 = length of the ring around the column, d/2 away from it

## 8.6&
P_u = factored load of the column
A = area of the footing
A₁ = area over which the pressure has spread
A₂ = area of the column
β = long side divided by short side
k_s = factor for the shape of the column

## 8.7
p = pressure of the ground, kN/m²
M = moment at the base of the stem
M_u = the same with the 1.5 load factor
K_a = active earth pressure coefficient
γ = unit weight of the soil
h = depth below the top of the wall
d = effective depth of the stem
A_st = steel area per metre length
L_d = development length
b = width of the strip, 1000 mm
H = height of the wall with its base, m
W = weight on the base for each metre, kN
B = length of the base, m
e = distance of the load from the middle, m
a = distance between two bars, mm

## 8.7$
φ = friction angle of the soil
γ_f = safety factor of the load, 1.5
! m

## 8.7%
h′ = depth at which half of the bars can stop
q = load on the ground behind the wall

## 8.7$@The heel of the same wall
M | M_u = moment at the stem that bends the heel, for each metre of wall, kN·m
d = depth of the steel in the base slab, mm

## 8.7@d = thickness − cover
d = effective depth of the base, mm
M_u = factored moment in the base, kN·m

## 8.7@load from above: M @@ pressure from below: M @@ left over: M @@ even part: M
M = moment in the base beside the stem, kN·m
M_u = the same with the 1.5 load factor

## 8.8
T = hoop tension on each metre height of wall
γ_w = unit weight of water, 9.81 kN/m³
H = depth of water
D = diameter of the tank
t = wall thickness
A_st = steel area
σ_st = permissible stress in the steel
σ_ct = permissible tension in the concrete
m = modular ratio: how many times stiffer steel is than concrete
WSM = working stress method
HYSD = high yield strength deformed bars
# 1000 = a strip of one metre, in mm
M = moment at the foot of the wall, kN·m

## 8.8%
σ = pull in the concrete

## 8.8&
w/c = water–cement ratio by weight

## 8.9
W = weight of brickwork on the lintel
M = bending moment in the lintel
L = span
SR = slenderness ratio
h_eff = effective height of the wall
t_eff = effective thickness of the wall
H = actual height between floors
w_u = factored load per metre
M_u = factored moment
f_d = pressure from the dead load
h = height of the triangle
d = depth to the steel, mm
A_st = area of the steel, mm²
b = width of the lintel, mm

## 8.9%
t = thickness of the wall
γ = unit weight of the brickwork
h_ef = effective height
t_ef = effective thickness

## 8.10
f = stress at the top or bottom edge
P = prestressing force
A = area of the section
e = distance of the cable below the centroid
Z = section modulus
M = bending moment from the loads
w = upward load the curved cable gives
L = span
M_cr = moment at which it cracks
f_cr = tensile strength in bending
θ = slope of the wire; in the table of losses, creep coefficient
μ = friction coefficient
k = friction from small waves in the tube, for each metre
x = distance from the jack
E_s = modulus of elasticity of steel
m = modular ratio
f_c = stress in the concrete beside the wire
ε = shrinkage strain
η = share of the force that is left
M_d = moment from the own weight
M_L = moment from the other loads
f_cc = allowed push in the concrete
f_ct = allowed pull in the concrete
D = depth of the girder
E = elastic modulus of the steel, 200 000 N/mm²
α = change of direction of the cable, in radians
b = width of the girder, mm
I = second moment of area, mm⁴
t = age of the concrete, days

## 8.10$
M_q = moment of the traffic
E_c = Young's modulus of the concrete
e = distance of the cable below the centroid, mm

## 8.10%
e = how far the wires lie off the middle; in the friction formula: 2.718
Δf = loss of stress in the wire
y = height of the wire's curve at the place x

## 8.10&
P_x = force left at the distance x
P₀ = force at the jack
e = 2.718 in the friction formula; elsewhere, distance of the cable from the centroid
Δ = slip at the anchor, mm

## 8.10~
y = height of the cable at the distance x
x = distance from the end of the girder
e = sag of the cable in the middle
P = pull in the cable

## 8.11
T = the time that the building takes for one swing, s
A_h = share of the building's weight that acts sideways
Z = zone factor: how strong earthquakes are there
I = importance factor
R = response reduction factor: how well the building can bend without collapsing
S_a = spectral acceleration: how strongly a building of this period is shaken
V_B = base shear: total sideways force
W = seismic weight of the building
T_a = natural period of the building
Q_i = sideways force at floor i
W_i = weight of floor i
h_i = height of floor i above the base
W_j = weight of every floor in turn
h_j = height of every floor in turn
h = height of a floor above the ground, m

## 8.11$
Q₁ = sideways force at the first floor, kN
Q₂ = sideways force at the second floor, kN
Q₃ = sideways force at the third floor, kN
Q₄ = sideways force at the roof, kN

## 8.11&
! V
M_c = strength of the columns at a joint
M_b = strength of the beams at a joint
φ = diameter of the hoop bar
d = width of the building in the direction of the shaking, m

## 9.1
f_u = ultimate strength of the steel, N/mm²
E = Young's modulus, N/mm²
ε = a correction for other steel grades; it is 1 for E250
b = width of the flange sticking out from the web
t_f = flange thickness
Z_p = plastic section modulus
Z_e = elastic section modulus
M_d = design bending strength
γ_m0 = safety factor for yielding, 1.10
V_d = design shear strength
h = depth of the section
t_w = web thickness
E250 = structural steel with a yield stress of 250 N/mm²
f_y = yield strength of the steel, N/mm²
G = shear modulus
M = bending moment
V = shear force
w = load per metre
L = span
I = second moment of area, mm⁴
δ = sag in the middle, mm
b_f = width of the flange, mm
d = depth of the web between the flanges, mm

## 9.1$
I_z = second moment of area about the strong axis

## 9.1&
ν = Poisson's ratio
α = growth for each °C
γ_m1 = safety factor for breaking, 1.25
γ_mb = safety factor for bolts
γ_mw = safety factor for welds
β_b = 1 for plastic and compact sections, Z_e/Z_p for semi-compact ones
A_v = area that takes the shear
f_yw = yield strength of the web
d = depth of the web between the roundings
M_p = plastic moment
M_y = moment at first yield

## 9.1^
β_b = 1 for plastic and compact sections, Z_e/Z_p for semi-compact ones
Z_p = section modulus when the whole section yields, mm³
f_y = yield stress of the steel, N/mm²

## 9.2
V_dsb = strength of one bolt in shear
V_dpb = strength of one bolt in bearing on the plate
f_ub = ultimate strength of the bolt
A_nb = bolt area through the threads
A_sb = bolt area through the plain shank
n_n = number of shear planes through the threads
n_s = number of shear planes through the shank
γ_mb = safety factor for bolts, 1.25
k_b = factor for how close the bolt is to the edge and to other bolts
d = bolt diameter
t = plate thickness
f_u = ultimate strength of the plate
P = load on the bracket
n = number of bolts
F = extra force on a bolt from twisting
M = twisting moment on the bolt group
r = distance of a bolt from the centre of the group
μ = friction between the plates
K = factor for the hole
F₀ = pull in the tightened bolt
f_yb = yield strength of the bolt
V = force across one bolt
T = force along one bolt
V_db | T_db = the most it can take of each
e = distance of the load from the centre
Σr² = add up the squares of all distances
F_d = equal share of the load
θ = angle between the two forces
m = number of rows
p = distance between the bolts
f_y = yield strength of the plate
f = stress across the weld
q = stress along the weld
J = polar moment of the weld lines
d₀ = diameter of the hole, mm
# 2.5 = found in tests: the plate in front of the bolt can take 2.5 times f_u before it tears (IS 800)

## 9.2$
! a
M18 = bolt of 18 mm
x | y = place of the bolt, measured from the centre of the group, mm
M20 = bolt of 20 mm

## 9.2%
s = size of the weld
l = length of the joint
e = distance of the hole from the edge; in M = P e, distance of the load from the centre of the bolts

## 9.2&
β_lj = reduction factor for a long joint
β_lg = reduction factor for a thick grip
β_pk = reduction factor for packing plates
β_lw = reduction factor for a long weld
l_j = length of the joint
A_n = area through the threads
γ_m0 = safety factor for yielding, 1.10
γ_mw = safety factor for welds
γ_mf = safety factor against slip
f_wd = design strength of the weld
t_t = throat of the weld
μ_f = friction between the plates
n_e = number of surfaces that rub
K_h = factor for the hole
F₀ = pull in the tightened bolt
P = load on the group
n = number of bolts
K = 0.7 for a right angle
e = distance of the hole from the edge of the plate

## 9.2$@A weld made in the shop
! m

## 9.2@T = 0.9 f_ub
T = pull that one bolt can take, N

## 9.2@T = circumference
T = turning moment that the weld can take, N·mm
r = radius of the ring of weld, mm

## 9.2@crushing the plate: V
V = force that the plate can take from one bolt, N
e = distance of the hole from the edge of the plate, mm

## 9.2@cut across: V @@ V = f_ub (A_nb + A_sb)
V = force that one bolt can take across, N

## 9.2@n = √[6 M/(m p V_db)]
n = number of bolts in one row

## 9.2@one bolt holds μ n K F₀
n = number of surfaces that rub

## 9.2~
i = number of the bolt
θ = small angle by which the plate turns
k = force of a bolt for each mm it moves
F_i = force on that bolt
r_i = its distance from the centre
F_x | F_y = parts of the force
x | y = place of the bolt, measured from the centre

## 9.3
T_dg = strength against the whole member yielding
T_dn = strength against tearing across the holes
T_db = strength against a block tearing out (block shear)
A_g = full area of the section
A_n = area left after taking out the holes
γ_m0 = safety factor for yielding, 1.10
γ_m1 = safety factor for breaking, 1.25
f_u = ultimate strength of the steel
b = width of the plate
n = number of holes in the tear line
d_h = hole diameter
p = stagger: distance between holes along the pull
g = gauge: distance between holes across the pull
t = plate thickness
T = pull in the member
A_vg = cut surface, whole
A_vn = cut surface, without the holes
A_tg = torn surface, whole
A_tn = torn surface, without the holes
f_y = yield strength
A_nc = net area of the bolted leg
A_go = area of the free leg
β = share of the free leg
α = share of the net area
w = width of the free leg
b_s = way from the bolts to the tip of the free leg
L_c = length of the row of bolts
v = the way along the pull

## 9.3$
T_d = the most the member can carry, kN
Tdb1 | Tdb2 = the two ways in which a block can tear out

## 9.3&
p_s = stagger: distance between holes along the pull

## 9.3^
# 0.9 = the code counts only nine tenths of the breaking strength across holes
# 1.4 | 0.076 = from tests on angles that were bolted at one leg

## 9.3~
! A

## 9.4
KL = effective length of the leg
r = radius of gyration
KL/r = slenderness ratio
f_cc = Euler buckling stress
E = Young's modulus
λ = slenderness as a number with no units
φ = a step in the calculation
α = imperfection factor: larger for sections that are less straight
f_cd = design compressive stress
γ_m0 = safety factor, 1.10
P_d = design strength in compression
f_y = yield strength
λ_e = slenderness to use
λ_vv = slenderness about the weakest axis
λ_φ = slenderness against twisting
k₁ | k₂ | k₃ = numbers from the table
l = length
r_vv = smallest radius of gyration
b₁ | b₂ = widths of the two legs
t = thickness of the angle or of the plate
V = sideways force, 2.5 % of the load
N = number of parallel planes
θ = angle between the bar and the column
C = distance between the battens
S = distance between the lines of bolts
w = pressure under the plate
a | b = how far the plate sticks out
A = area of the section
P = load of the column, N
# 0.5 = from solving the quadratic equation behind the buckling curve
# 0.2 = below this slenderness the column doesn't buckle

## 9.4$
! I y
K = factor for how the ends are held
V_t = sideways force for the lacing, kN

## 9.4%
! I z y c
h = depth of the section
b = width of the section

## 9.4&
! I
h = depth of the section
b_f = width of the flange
t_f = thickness of the flange
t_s = thickness of the base plate

## 9.4^
# 2.5 | 0.3 = from bending of a plate in two directions, with Poisson's ratio 0.3

## 9.4$@Another curve
! c

## 9.5
w = load on each metre, kN/m or N/mm
δ = sag in the middle, mm
I = second moment of area for bending downwards, mm⁴
M_d = design bending strength
Z_p = plastic section modulus
γ_m0 = safety factor, 1.10
λ_LT = slenderness for sideways buckling
χ_LT = reduction factor for sideways buckling
φ_LT = a step in the calculation
α_LT = imperfection factor
β_b = 1 for plastic and compact sections
f_bd = design bending stress
f_y = yield strength
V = shear force
V_d = the most shear it can take
M_dv = moment that is left at high shear
M_fd = moment that the flanges take alone
β = share that is lost
Z_e = elastic section modulus
b_e = length of web that is pressed
t_w = thickness of the web
t_f = thickness of the flange
R = rounding between web and flange
b₁ = length of the support
h = depth of the beam
d = clear depth of the web
f_cd = stress that a column of that slenderness can take
F = force that crushes the web
M = moment
A_p = area of one plate
α = imperfection factor: 0.21 for a rolled beam
φ | λ = helpers: φ comes from the slenderness λ
c = the buckling curve to use (a, b, c or d)
# 0.5 = from solving the quadratic equation behind the buckling curve
# 0.2 = below this slenderness the code takes nothing off
M_cr = moment at which a perfect beam would roll over, N·mm
I_y = second moment of area for bending to the side, mm⁴
G = shear modulus of steel, N/mm²
I_t = torsion constant, mm⁴
I_w = warping constant: resistance of the two flanges when the section twists, mm⁶
L = length between two places where the top flange is held, mm
E = Young's modulus of steel, N/mm²
h_f = distance between the middles of the flanges, mm

## 9.5&
ε = √(250/f_y)
L_LT = length between points where the flange is held
P = load on the column
P_d = the most the column can take
K_y | K_LT | C_my = factors for how load and moment act together
M_y | M_z = moments about the two axes
M_dy | M_dz = the most the section can take about each
h_f = distance between the flanges
I = second moment of area

## 9.6
EOT = electric overhead travelling crane
M_max = largest bending moment
W = wheel load with impact
L = span of the girder
a = distance between the wheels
d = economical depth of the girder
M = bending moment
k = depth of the web divided by its thickness
f_y = yield strength
t_w = thickness of the web
c = distance between the stiffeners
k_v = factor for the stiffeners
μ = Poisson's ratio, 0.3
E = modulus of elasticity
τ_cr = shear stress at which the web begins to buckle
λ_w = slenderness of the web
τ_b = shear stress the web can take
V = shear force
A_f = area of the flange
ȳ = distance of the flange from the middle
I = second moment of area

## 9.6%
x = place of the first wheel, from the end of the girder

## 9.6&
A_f = area of the flange

## 9.6~
R_A = push of the left support
x = distance of the first wheel from the left support

## 9.7
k1 = factor for the importance of the building
k2 = factor for the height and surroundings
k3 = factor for the hills
k4 = factor for cyclones
Vb = basic wind speed for the region, m/s
V_z = design wind speed at that height, m/s
V_b = basic wind speed for the place, from the map
k₁ = factor for the life of the building
k₂ = factor for height and surroundings
k₃ = factor for hills and valleys
k₄ = factor for cyclone areas
p_z = wind pressure, N/m²
p_d = design wind pressure
K_d = factor for wind direction
K_a = factor for area
K_c = factor for combined effects
t = cost of trusses for each square metre
p = cost of purlins for each square metre
r = cost of sheets for each square metre
α = slope of the roof
P = load on the purlin across the slope
H = load on the purlin along the slope
L = distance between the trusses
M = moment
M_z | M_y = moments in the two directions
M_dz | M_dy = the most it can take in each
C_pe = pressure coefficient outside
C_pi = pressure coefficient inside
ρ = density of air, 1.2 kg/m³
# 0.6 = ½ × 1.2, half the density of air
# 0.7 = the code's lower limit: never less than 70 % of p_z

## 9.7&
F = wind force
A = area of the surface

## 9.7$@Wind on the new market shed
k = one of the four factors k₁ to k₄ for the wind speed

## 9.8
x = distance from the support, m
w = load on every metre at which the beam collapses, kN/m
λ = load factor: how many times the working load causes collapse
θ = small rotation given to the mechanism
M_p = plastic moment: the most the section can take
L = span
UDL = uniformly distributed load
S = shape factor
M_y = moment at the first yield
Z_p = plastic section modulus
Z_e = elastic section modulus
A = area
ȳ₁ | ȳ₂ = distances of the two halves from the line between them
b = width
d = depth
a = distance of the load from the fixed end
# 1.5 = 6/4
W = one load at which the beam collapses, kN

## 9.8%
δ = distance that a load moves
r = number of extra reactions
! I

## 9.8&
! I
λ_c = true collapse load factor
M = bending moment
W_c = collapse load, single
w_c = collapse load, on each metre
V = upright load on the frame
H = sideways load on the frame
h = height of the frame
L = span

## 9.8@load W at a from the fixed end @@ both ends fixed, load at a and b
b = distance of the load from the other end

## 10.1
σ = surface tension, N/m
θ = angle the water makes with the wall of the tube
d = diameter of the tube or pore, m
ρ = density of water, 1000 kg/m³
h = height the water climbs, m
τ = shear stress in the fluid
μ = viscosity
u = velocity
y = distance from the wall
ν = kinematic viscosity: viscosity divided by density
S = specific gravity
γ = unit weight
A | B | n = numbers that belong to the liquid
K = bulk modulus: how hard it is to squeeze
p = pressure
V = speed
t = thickness of the film
g = 9.81 m/s²
N = turns in a minute

## 10.1$
ΔV = change of the volume
Δp = change of the pressure; in the drop, extra pressure inside
ρ = density of the liquid, kg/m³

## 10.1%
Δp = extra pressure inside the drop
V = volume

## 10.1&
ρ_water = density of water, 1000 kg/m³

## 10.1$@Three short ones
! m

## 10.1@a drop of 1 mm
d = diameter of the drop, m

## 10.1@between two parallel plates
d = distance between the plates, m

## 10.1@pull along the slope = friction
A = area of the block that touches the film, m²

## 10.1@speed at the surface: V = π d N
d = diameter of the shaft, m

## 10.1@surface A = π d
A = surface of the shaft that rubs, m²
d = diameter of the shaft, m

## 10.2
p = pressure, Pa
ρ = density of water, 1000 kg/m³
h = depth below the surface
F = total force on the gate
A = area of the gate
h̄ = depth of the gate's centroid
h_cp = depth where the total force acts (centre of pressure)
I_G = second moment of the gate's area about its own centroid
θ = angle of the gate with the water surface
GM = metacentric height: positive means it stays upright
I = second moment of the waterline area
V = volume of water pushed aside
BG = distance from the centre of buoyancy to the centre of gravity
b = width of the shape
d = height of the shape
S = specific gravity
W = weight in air
W′ = weight in water
a = acceleration
a_x = acceleration sideways
a_z = acceleration upward
z = height above the lowest point of the bowl
ω = turning speed in radians per second
r = distance from the axis
c = a fixed number
T = time of one roll
k = radius of gyration
γ = unit weight of water, 9.81 kN/m³
N = turns in a minute
G = centre of gravity

## 10.2$
Hg = mercury

## 10.2%
θ = angle of the gate with the water surface
V = volume of water pushed aside; in a whirl, the speed

## 10.2&
θ = slope of the water surface

## 10.2$@Does the ferry float upright?
! B

## 10.2@I/V = d²/(16
d = diameter of the cylinder, m

## 10.2@U-tube between two pipes
h = difference of the two pressures, as a height of water

## 10.2@direction: tan θ
θ = angle of the whole force with the level

## 10.2@tan θ = a/g @@ from class: 3 m long, 1 m high
θ = slope of the water surface

## 10.2~
y = depth of the strip below the surface
b = width of the strip
I₀ = second moment of the area about the water surface

## 10.3
Q = flow, m³/s
V₁ = speed of the water at the first place, m/s
V₂ = speed of the water at the second place, m/s
A₁ = area of the pipe at the first place, m²
A₂ = area of the pipe at the second place, m²
u = velocity in the x direction
v = velocity in the y direction
w = velocity in the z direction
x | y | z = position
a = acceleration
a_x = acceleration in the x direction
ω_z = rate of spin
ψ = stream function: constant along a streamline
φ = velocity potential
ρ = density
V = velocity
t = time
ψ₁ | ψ₂ = stream function on two streamlines
dx | dy | dz = a small step along the line
ρ₁ | ρ₂ = density at the two places
a_x | a_y = acceleration in the two directions
Γ = circulation
d = width of the pipe

## 10.3$
! D

## 10.3%
q = flow between two streamlines
Δψ = difference of the stream function

## 10.3&
ω = rate of spin
A = area

## 10.4
V₁ = speed of the water before, m/s
V₂ = speed of the water after, m/s
F = the force that the water feels, N
θ = the angle of the notch
p = pressure
ρ = density of water
V = velocity
z = height above a fixed level
H = total head: total energy per unit weight, m
h_L = head lost to friction
Q = flow, m³/s
C_d = coefficient of discharge: real flow divided by ideal flow
a₁ = area of the pipe
a₂ = area of the throat
h = drop in pressure head, m of water
x = difference in mercury levels
S_m = specific gravity of the mercury
S = specific gravity of the water
T = time to empty
A = plan area of the tank
a = area of the hole
dp = small change of pressure
dV = small change of speed
dz = small change of height
t = time
L = length of the crest
C = weir number
V_a = speed with which the water arrives
h_a = V_a²/(2g)
α = factor for energy
β = factor for momentum
u = speed at one point
dA = a small part of the area
p₁ | p₂ = pressure at the two places
z₁ | z₂ = height of the two places
V₁ = speed of the water before, m/s
V₂ = speed of the water after, m/s
H₁ | H₂ = total head at the two places, m; for a tank, the water depth at the start and at the end; for a weir, the water above the crest in front and behind
C_c = coefficient of contraction: area of the jet divided by area of the hole
C_v = coefficient of velocity: real jet speed divided by ideal speed

## 10.4%
C = for the Pitot tube its coefficient, about 0.98; for the ogee weir about 2.2

## 10.4&
EGL = energy grade line
HGL = hydraulic grade line: height to which water would rise in a tube
C = coefficient of the Pitot tube
L = length of the crest
n = number of end contractions
H = height of the water above the crest
C_d = share of the calculated flow that really comes
a₁ = area of the pipe, m²
a₂ = area of the narrow place, m²

## 10.4^
H₁ | H₂ = total head at the two places, m

## 10.4$@Emptying the old tank
H = depth of the water at the start, m

## 10.4$@The meter in the new main
C_d = share of the calculated flow that really comes
a₁ = area of the pipe, m²
a₂ = area of the narrow place, m²

## 10.4@F = 2 (p A @@ 300 mm, 20 m of water, 3.5 m/s
θ = angle by which the pipe bends
A = area of the pipe, m²

## 10.4@Q = (8/15) @@ rectangle of the length L @@ L [(H + h_a)
H = height of the water above the edge that it flows over, m

## 10.4@V = √(2 g h)
h = height of the liquid above the opening, m

## 10.4@at the top: p = p(air) @@ ρ g z = 750
z = height of the highest point above the surface, m

## 10.4@from class: petrol (750
h = height of the surface above the end of the hose, m
z = height of the highest point above the surface, m

## 10.4@time to empty a tank of area A
H = depth of the water at the start, m
t = time to empty it, s

## 10.4@α = ∫u³ dA
A = area of the pipe, m²
V = average speed, m/s

## 10.5
Re = Reynolds number: inertia compared with viscosity
V = velocity
L = length
L_r = length scale: model length divided by real length
V_r = ratio of model to river for velocity
T_r = ratio of model to river for time
Q_r = ratio of model to river for flow
F_r = ratio of model to river for force
ρ = density
μ = viscosity
F = drag force
D = diameter of the sphere
φ = "some function of", to be found by experiment
M = mass, a basic dimension
T = time, a basic dimension
p = pressure
σ = surface tension
n = Manning's roughness
C = a pure number
a | b | c = powers you are looking for
Fr = Froude number: inertia compared with gravity; F with a small r is the ratio of the forces

## 10.5$
Q_m = flow in the model
Q_p = flow in the river

## 10.5&
Eu = Euler number
We = Weber number
Ma = Mach number
Δp = difference of pressure
P_r = ratio of the powers
ν_r = ratio of the kinematic viscosities
c = speed of sound
n = number of quantities
m = number of basic dimensions

## 10.5@speed: √L
L = length scale: length of the model/real length

## 10.5@ρᵃ Vᵇ Dᶜ F
M = basic dimension: mass
L = basic dimension: length
T = basic dimension: time

## 10.5~
f = "depends on"
π₁ | π₂ = the two groups without units

## 10.6
! s
Δp = sudden rise in pressure
ρ = density of water
c = speed of the pressure wave in the pipe
L = length of the pipe
t_c = time taken to close the valve
h_f = head lost to friction
f = friction factor
D = pipe diameter
Re = Reynolds number
Q = flow
ΔQ = correction to the guessed flow
r = resistance of each pipe: head loss = rQ²
K = bulk modulus of water
E = Young's modulus of the pipe
t = wall thickness
T = time in which the valve is closed
R = radius of the pipe; in Chézy's formula, area/wet edge
S = slope of the energy line
C = Chézy's number
u = speed at one point
u_max = speed in the middle
y = distance from the wall
μ = viscosity
τ₀ = friction at the wall
B = gap between the plates
U = speed of the moving plate
u* = shear velocity
δ′ = thickness of the calm layer at the wall
k = height of the bumps
k₀ = height of the bumps when new
α = growth in one year
C_c = narrowing of the jet
P = power
H = whole height
γ = unit weight of water
a = area of the tank and of the pipe
L₁ | L₂ = lengths of the pipes
D₁ | D₂ = diameters of the pipes
H_J = height of the energy line where the pipes meet
V₁ = speed before
V₂ = speed behind
J = the point where the pipes meet
V = average speed of the water in the pipe, m/s
A = area of the pipe, m²

## 10.6$
CI = cast iron
θ = slope of the pipe
Q₁ | Q₂ = flow in the two branches

## 10.6%
t = thickness of the wall; for a tank: time to empty it
A = area of the pipe; for a tank: area of the tank
a = area of the pipe at the tank
K = bulk modulus of water; for a tank: sum of the loss factors
ν = kinematic viscosity, m²/s
p = pressure in the pipe

## 10.6&
f′ = the other friction coefficient, f/4
L_i = length of each pipe
D_i = diameter of each pipe
n = power of the flow in the loss
V_max = speed in the middle
k = height of the bumps; K in valves, the loss factor
K = loss factor of a bend or valve
h_f = head lost to friction

## 10.6^
# 32 = 8 × 4: in a pipe Δp = 8 μ V L/R², and R² = D²/4
# 12.1 = 2 g π²/16, because V = 4Q/(π D²)

## 10.6$@Three pipes
Δp = fall of the pressure along the pipe

## 10.6@time to empty a tank A through a pipe a
t = time to empty it, s
A = area of the tank, m²
a = area of the pipe, m²
H = height of the water at the start, m
K = sum of the loss factors: friction, entry and exit

## 10.6~
τ = shear stress between the layers
r = distance from the middle of the pipe
R = radius of the pipe
A = area of the pipe
t = time
u = speed at the distance r

## 10.7
δ = thickness of the boundary layer
x = distance from the front edge
Re_x = Reynolds number at distance x
Re_L = Reynolds number for the whole length
Re = Reynolds number
F = drag force
μ = viscosity
D = diameter of the grain
V_s = settling speed
G = specific gravity of the grain
d = grain diameter
ν = kinematic viscosity
δ* = displacement thickness
θ = momentum thickness
δ_E = energy thickness
u = speed at the distance y from the wall
η = y/δ
H = δ*/θ, the shape factor
τ₀ = friction at the wall
α = angle to the wind
C_D = drag coefficient
C_L = lift coefficient
U = speed of the water or air outside the layer, m/s
V = speed of the body through the water or air, m/s; for a grain, the speed at which it sinks
ρ = density of what flows past, kg/m³: water 1000, air about 1.2
A = area that counts, m²: for a hull the wet surface, for a chimney the front, for a wing or kite its own area

## 10.7$
! s
cP = centipoise: 0.001 N·s/m²

## 10.7%
A = area that counts, m²

## 10.7&
δ_e = energy thickness
log₁₀ = logarithm to base 10
y = distance from the wall
L = length of the plate; in the lift formulas, the lift
Γ = circulation

## 10.8
S1 = slope of the energy line
R1 = hydraulic radius at the first place, m
R2 = hydraulic radius at the second place, m
V = average velocity, m/s
n = Manning's roughness: bigger for rougher channels
R = hydraulic radius: flow area divided by wetted perimeter
S = slope of the bed
Q = flow, m³/s
C = Chézy's constant
q = flow for each metre of width
y = depth of water
y_c = critical depth
E = specific energy: depth plus velocity head
E_c = the least possible specific energy for that flow
Fr = Froude number: below 1 is slow and deep, above 1 is fast and shallow
b = width of the channel
D = hydraulic depth: area divided by top width
A = area of the water
P = wet edge
T = width at the surface
B = width of the bed
m = side slope: m sideways for 1 up
d = size of the stones
τ₀ = pull of the water on the bed
γ = unit weight of water
c = speed of a small wave
y₁ = depth before
y₂ = depth after
F = specific force
ȳ = depth of the centre of the area
V₁ = speed before
V₂ = speed after
V_w = speed of the surge
q_max = largest flow for each metre of width
ρ = density of water, 1000 kg/m³
# 1.5 = 1 + ½: the depth y_c plus the velocity head y_c/2

## 10.8$
y₀ = whole depth
V̄ = average speed
k = a fixed number
ky0 = the number k × the depth

## 10.8%
V̄ = average speed

## 10.8&
α = factor for energy
β = factor for momentum
M = specific force
z̄ = depth of the centroid of the water
Δz = height of the hump

## 10.8$@When the speed isn
V = speed at the height y, m/s
y = height above the bed, m
y₀ = depth of the water, m

## 10.9
y = depth of water
x = distance along the channel
S₀ = slope of the bed
S_f = friction slope: head lost per metre
Fr = Froude number
Δx = distance between the two depths
E₁ | E₂ = specific energy at the two depths
S̄_f = average friction slope between them
M₁ | M₂ | M₃ = the three surface shapes on a mild slope
S₁ | S₂ | S₃ = the three surface shapes on a steep slope
E = energy measured from the bed
n = roughness
R = hydraulic radius
V = speed
q = flow for each metre of width
y_n = normal depth
y_c = critical depth
S_c = critical slope
g = 9.81 m/s²
dE = small change of the energy

## 10.9$
b = width of the canal, m
Q = flow, m³/s

## 10.9%
ΔE = difference of the specific energy

## 10.10
y₁ = depth before the jump
y₂ = depth after the jump
Fr₁ = Froude number before the jump
V₁ = velocity before the jump
E_L = head lost in the jump
q = flow for each metre of width
y_c = critical depth
Fr₂ = Froude number after the jump
E₁ = energy before the jump
r = y₂/y₁
y_t = depth of the river below
A₁ = area before
A₂ = area after
ȳ₁ | ȳ₂ = depth of the centre of the area
γ = unit weight of water, 9.81 kN/m³

## 10.10$
y = depth of the still water

## 10.10%
y = depth of the water, m

## 10.10&
Q = flow under the gate, m³/s
C_d = coefficient of discharge
b = width of the gate
a = how far the gate is open
c = speed of the wave
V = speed of the water

## 10.10~
V₂ = speed after the jump
V = speed
y = depth
ρ = density of water

## 10.11
F = force of the jet
ρ = density of water
a = area of the jet
V = speed of the jet
u = speed of the bucket or plate
η_max = best possible efficiency
k = friction factor of the bucket; 1 means no friction
β = angle of the bucket at exit
H = net head, m
N_s = specific speed
N = speed, turns per minute
P = power, kW
θ = angle between jet and plate
W = weight of the plate
D = diameter of the wheel
d = diameter of the jet, or of the hub
m = D/d
Q = flow
B = width of the wheel
γ = unit weight of water
η₀ = overall efficiency
V₁ = speed of the water at the inlet
u₁ = speed of the wheel at the inlet
u₂ = speed of the wheel at the outlet
V_r = speed of the water seen from the blade
V_w = part of the speed along the rim, whirl
V_w1 = part of the speed along the rim, whirl, at the inlet
V_w2 = part of the speed along the rim, whirl, at the outlet
V_f = part of the speed across the rim, flow
V_f1 = part of the speed across the rim, flow, at the inlet
p = pressure
H_a = height of the air pressure
H_v = height of the vapour pressure
H_s = height of the wheel above the water below
V₂ = speed at the top of the tube
V₃ = speed at the bottom of the tube
σ = Thoma's number
N_m = speed of the model
D_m = size of the model
P_m = power of the model
η_m = efficiency of the model
η = efficiency

## 10.11$
S = specific gravity of the oil

## 10.11%
d = diameter of the jet; for the Kaplan turbine, of the hub

## 10.11&
F_n = force at right angles to the plate
φ = angle by which the vane turns the jet
C_v = coefficient of velocity
σ_critical = value below which bubbles begin to form
H_atm = air pressure as a height of water
N_u = speed for a head of 1 m
Q_u = flow for a head of 1 m
P_u = power for a head of 1 m
D = diameter of the wheel
d = diameter of the jet

## 10.11@pressure below the wheel
k = share of the speed energy that is lost in the tube

## 10.12
NPSH_a = net positive suction head available: the margin above boiling at the pump inlet
p_atm = atmospheric pressure
p_v = vapour pressure: the pressure at which water boils
ρ = density of water
h_s = suction lift: height of the pump above the water
h_fs = head lost in the suction pipe
Q = flow
H = head
N = speed of the pump
D = diameter of the impeller
P = power
u₁ = speed of the wheel at its inner edge
u₂ = speed of the wheel at its outer edge
V_w2 = whirl of the water at the outlet
V_f | V_f1 | V_f2 = speed of the water across the wheel
φ = angle of the blade at the outlet
θ = angle of the blade at the inlet
H_m = manometric head
Ns = specific speed
A = area of the piston
L = stroke
g = 9.81 m/s²
NPSH = net positive suction head: what's left of the air's pressure at the pump, m of water
γ = unit weight of water, 9.81 kN/m³
η = efficiency

## 10.12$
f′ = friction coefficient, f/4
V = speed of the water in the pipe
L = length of the pipe; for the piston, the stroke
D = diameter of the pipe, or of the wheel

## 10.12%
Q₁ | Q₂ = flow before and after
N₁ | N₂ = speed of the pump before and after
D₁ | D₂ = diameter of the impeller before and after

## 10.12&
H_e = Euler head
η_o = overall efficiency
P_shaft = power on the shaft
H_static = height that the water is lifted
k = resistance of the pipe
h_a = head needed to speed up the water
l = length of the pipe
a = area of the pipe
ω = turning speed of the crank, rad/s
r = radius of the crank
θ = angle of the crank
Q_th = calculated flow
Q_act = real flow

## 10.12$@Three short ones
η₀ = overall efficiency
Q₁ | Q₂ = flow of the first and the second pump, m³/s
N₁ | N₂ = turns in a minute of the first and the second pump
D₁ | D₂ = diameter of the first and the second wheel, m

## 10.13
! m
P = power
η = efficiency
ρ = density of water
Q = flow, m³/s
H = net head, m

## 11.1
σ = standard deviation: how far the readings typically are from their average
A_i = area of the polygon around each gauge
A = area of the whole catchment
N = number of rain gauges needed
C_v = coefficient of variation: how much the gauges differ from each other, as a % of their average
ε = error you can accept in the average rainfall, %
P_x = the missing rainfall at station X
N_x = normal (long-term average) yearly rainfall at X
n = number of neighbouring gauges used
P_i = rainfall recorded at each neighbour in that storm
N_i = normal yearly rainfall at each neighbour
P̄ = average rainfall over the whole catchment
P_c = corrected rainfall
P_r = rainfall as recorded
S₁ = slope of the line before the change
S₂ = slope of the line after the change
L = length of the catchment
P = length of its edge
π = 3.14
X = the station whose reading is missing

## 11.1$
! B C
a_i = share of the catchment that belongs to each gauge

## 11.1%
i = how hard it rains, mm/h
T = return period, years
t = how long the storm lasts
K | x | a = numbers from the rain records of the place
n = number of neighbouring gauges; in the last formula, a number from the rain records

## 11.1$@Finding a missing reading
! A

## 11.2
! m
f = rate at which the soil takes in water at time t, mm/h
f_c = final steady rate, once the soil is wet
f₀ = rate at the very start, when the soil is dry
k = how quickly the rate falls, per hour
t = time since the rain began, h
F = total water soaked in so far, mm
F(t) = total water soaked in up to time t, mm
e = 2.718, the base of natural logarithms
φ = φ-index: one average loss rate for the whole storm, mm/h
P = rain
R = runoff; in the sum for the sun, its energy on each square metre
W = W-index
E = evaporation
ρ = density of water
L = heat that turns 1 kg of water into vapour
e_w = vapour pressure at the water, mm of mercury
e_a = vapour pressure in the air, mm of mercury
V = wind, km/h
p = air pressure, mm of mercury; in the formula for plants, share of daylight, %
C = a number for the lake
ET = evapotranspiration
T = temperature, °F
h = hours
D = depth of rain in the time given
H = heat

## 11.2$
i = how hard it rains, mm/h
Δt = length of one interval, h

## 11.2%
! A
i = intensity of the rain
Δt = length of one time step

## 11.2&
K = a number for the place
f(u) = a factor that grows with the wind u
C_p = pan coefficient

## 11.2@H. F. Blaney @@ k = 0.7, p = 7.2
k = number for the kind of plant

## 11.2@W = (P − R
t = time in which it rains harder than the soil can drink, h

## 11.2~
τ = time between 0 and t, used for adding up
t = time since the rain began, h

## 11.3
U₄ = flow from the 4-hour unit hydrograph
U₂ = flow from the 2-hour unit hydrograph
t = time since the rain began, hours
UH = unit hydrograph
Q_e = steady flow the S-curve settles at, m³/s
A = catchment area, km²
D = duration of the rain, h
Q = peak flow, m³/s
Q_p = peak flow, m³/s
C = runoff coefficient: share of the rain that runs off
I = rainfall intensity, mm/h
t_p = time from the middle of the rain to the peak, hours
C_t | C_p = numbers from a neighbouring river
L = length of the river, km; in Kirpich's formula, m
L_c = length from the middle of the catchment, km
S = slope
t_c = time of concentration
C₁ | C₂ = runoff coefficients of the parts
A₁ | A₂ = areas of the parts
φ = loss rate
m = metres
n = roughness number of Manning
R = hydraulic radius, m
y = depth of the water in the drain, m
h = hour
# 3.6 = from the units: mm/h × km² into m³/s
# 3600 = seconds in an hour
# 0.01 = 1 cm in metres
# 2.778 = 0.01 × 10⁶/3600

## 11.3%
U_D = unit hydrograph for D hours of rain
U_2D = unit hydrograph for 2D hours of rain

## 11.3&
N = days from the peak until the flood runoff ends
Q_n = flow at the time step n
P_m = excess rain in the step m
U = ordinate of the unit hydrograph
Δt = time step
n | m = number of the time step
L_ca = length from the middle of the catchment, km
S = only the shape of the curve

## 11.3$@Four short ones
U2D = flow from the unit hydrograph of double length
UD = flow from the given unit hydrograph

## 11.3@Q = (1/n) A R
Q = flow in the drain, m³/s
A = area of the water in the drain, m²

## 11.3@with A in hectares
A = area, hectares

## 11.3~
Q = steady flow, m³/s
S = only the shape of the curve

## 11.4
R = risk: chance that the flood comes at least once in the life of the structure
T = return period, years
n = life of the structure, years
x_T = flood with a return period of T years
x̄ = average of the yearly peak floods
K = frequency factor, from the return period; in flood routing, the travel time through the reach, h
K₁₀₀ = frequency factor for 100 years
σ = standard deviation of the yearly peaks
Q₁₀₀ = the 100-year flood
I₁ = inflow at the start of the time step
I₂ = inflow at the end of the time step
O₁ = outflow at the start of the time step
O₂ = outflow at the end of the time step
C₀ | C₁ | C₂ = routing coefficients; they always add up to 1
C = the three routing coefficients in order
x = weighting between inflow and outflow, 0 to 0.5
Δt = time step, h
p = chance that it comes in one year
q = chance that it doesn't come in one year
r = how many times
P = chance
y = a step in Gumbel's method
V = speed of the water
N = turns per second; in flood routing, a step
a | b = numbers of the meter
S = water stored in the reach
I = inflow
O = outflow
dS/dt = how quickly the storage grows

## 11.4$
D = the denominator K − K x + 0.5 Δt

## 11.4%
K = frequency factor (Gumbel); in the Muskingum formulas: storage time of the reach, h
a = water level at which the flow is zero; for the current meter: a number from its test
n = number of years
V = speed of the water
N = number of years in the list; in the Muskingum formulas, a step of the calculation

## 11.4&
Q = flow, m³/s
G = water level
a = water level at which the flow is zero
C | β = numbers of the station
C_D = number of Dickens for the region
C_R = number of Ryves for the region
A = area of the catchment, km²
P = chance in one year
m = rank of the flood, 1 for the largest
N = number of years of record
S₁ = water stored at the start of the step
S₂ = water stored at the end of the step
y_n = Gumbel's average for a short record
S_n = Gumbel's spread for a short record

## 11.5
Q = pumping rate
K = permeability of the aquifer
h₁ | h₂ = water level in the two observation wells, above the bottom of the aquifer
r₁ | r₂ = distance of those wells from the pumped well
R = radius of influence: the distance from the well at which the drawdown has become almost zero
b = thickness of the confined aquifer
s = drawdown: how far the water level has dropped
T = transmissivity: permeability times thickness
t = time since pumping began
r = distance from the pumped well
S = storativity: water released as the level drops
K/A = specific yield of the open well, per hour
A = area of the open well, seen from above
H = working head: how far down the level is kept while pumping
u = r²S/(4Tt), a number without a unit that puts distance and pumping time together
v = speed by Darcy's law
i = slope of the water level
n = porosity
α = how much the sand can be squeezed
β = how much the water can be squeezed
γ = unit weight of water
r_w = radius of the well, m
s₁ = drawdown at the first well; for the open well, at the start
s₂ = drawdown at the second well; for the open well, at the end

## 11.5$
D = diameter of the well

## 11.5%
Δs = difference of the drawdowns
h = height of the water above the clay, m

## 11.5&
S_y = share of the water that drains out
S_r = share of the water that stays
W(u) = Theis's well function, from a table

## 11.5$@Three short ones about wells
t = time in which the level rises again
A = area that the water passes through; for the open well, its area
# 7.24 = the logarithm from the line above, e = 2.718 turns it back
! e

## 11.5@K/A = (1/t)
t = time in which the water rises from s₁ to s₂, h

## 11.5@Q = K s @@ K s dt = @@ K/A = @@ the time is 80 minutes @@ K = 0.955 per hour @@ Q = (K/A)
K = water that the well gives in an hour for each metre of drawdown, m³/h for each m

## 11.5~
dh = a small change of the water level
dr = a small distance
h = water level above the bottom of the aquifer, m
b = thickness of the aquifer, m

## 11.6
K_t = water missing so far, at the end of this month
D = what the town uses in a month
Q = what the river brings in a month
K_{t−1} = water missing at the end of the month before
t = number of the month

## 11.6%
T = years until the volume is full
ΔV = volume that may fill with silt
η = share of the silt that stays in the lake
G = silt that comes in a year

## 11.6&
K = water missing so far
D_t = demand in the month t
Q_t = inflow in the month t

## 11.6$@How long until half
G = silt that the river brings in a year, million m³
η = share of the silt that stays
ΔV = storage that fills up with silt, million m³
T = years

## 11.7
Q = flow needed at the head of the canal, m³/s
γ_d = dry unit weight of the soil
γ_w = unit weight of water
d = depth of the root zone, m
F_c = field capacity: water content after the soil has drained
w_p = wilting point: water content at which plants wilt
m = present water content
d_w = depth of water to add
Δ = delta: total depth of water the crop needs, m
B = base period: days from first to last watering
D = duty: hectares that 1 m³/s can irrigate
n = porosity
y = depth of the water on the field
f = how fast the soil drinks, per hour
A = area
t = time
Na = sodium in the water, milliequivalents per litre
Ca = calcium in the water, milliequivalents per litre
Mg = magnesium in the water, milliequivalents per litre
SAR = sodium adsorption ratio
EC = electrical conductivity: how salty the water is
S = distance between the drains
K = permeability of the soil
a = height of the pipes above the tight layer
b = height of the highest water above the tight layer
q = water that one metre of drain carries off
CIR = water needed by the plant
NIR = water needed in the field
FIR = water needed at the field's edge
GIR = water needed at the head of the canal
Na₂CO₃ = sodium carbonate
CaSO₄ = calcium sulphate, gypsum
CaCO₃ = calcium carbonate, lime
Na₂SO₄ = sodium sulphate
R = hydraulic radius, m
# 8.64 = 86 400/10⁴
# 86 400 = seconds in a day

## 11.7$
CCA = area that can be cultivated

## 11.7%
t = time to water the strip
A = area that is watered
m = present water content

## 11.7&
! C1 C4 S1 S4 L ET
C_u = water that the crop uses
k = number for the crop
p = share of the year's daylight, %
t = average temperature, °C
m = metres

## 11.7$@How much must the canal bring
A = area to be watered
d = depth of one watering
t = time for one watering

## 11.7@size, 6 ha, 1 cm a day
D = diameter of the pipe, m
S = slope of the pipe
n = roughness number of Manning
Q = flow in the pipe, m³/s

## 11.7@t = (y/f) ln @@ a tube well of 0.02 @@ largest area: A = Q/f
Q = flow onto the field, m³/s
A = area under water, m²
t = time to water it

## 11.8
Q1 = the flow, under a sixth root
f5 = silt factor, to the fifth power
τ₀ = drag of the water on each square metre of the bed
γ_s = unit weight of the grains
γ = unit weight of water
V₀ = Kennedy's velocity: neither silts nor scours, m/s
m = critical velocity ratio, 1 for ordinary silt
D = depth of water, m
f = silt factor
d = silt size, mm
d_mm = silt size, mm
V = velocity, m/s
Q = flow, m³/s
P = wetted perimeter, m
R = hydraulic mean depth, m
S = slope of the bed
A = area of flow
y = depth of water
B = width of the bed
n = roughness in Manning's or Kutter's formula; in the sum for the lining, its life in years
θ = angle of the side slope
φ = friction angle of the grains
τ_c = drag that just moves the grains on a flat bed
C = cost of the lining
# 1.76 | 140 | 2.5 | 4.75 | 3340 = numbers that G. Lacey found by measuring steady canals; they hold in metres and seconds

## 11.8%
F = flexibility of the outlet
q = flow of the outlet
dq = change of the outlet's flow
Q = flow of the canal
dQ = change of the canal's flow
n = years that the lining lasts

## 11.9
t = thickness of the floor
h = pressure head left under the floor at that point
G = specific gravity of the floor concrete
L = creep length: path along the underside of the floor
C = Bligh's constant for the type of sand
H = head: difference in water level across the weir
b = length of the floor
d = depth of the downstream cut-off
α = floor length divided by cut-off depth
λ = a step in Khosla's formula, worked out from α
G_E = exit gradient
G_E,safe = the safe exit gradient for that sand
φ_E | φ_D | φ_C = share of the push that is left at the three corners of the back cut-off
φ_E1 | φ_D1 | φ_C1 = the same at the front cut-off

## 11.9%
L_h = level parts of the path
L_v = upright parts of the path

## 11.9&
L_w = weighted creep length
L_horizontal = level parts of the path
L_vertical = upright parts of the path
F = flexibility of the outlet
q = flow through the outlet
Q = flow in the distributary

## 11.10
P = push of the water on each metre of the dam, kN
B = width of the base
H = height of the dam
S_c = specific gravity of the masonry or concrete
c = uplift coefficient: 1 for full uplift, 0 for none
μ = friction between the dam and the rock
V = vertical forces
γ_w = unit weight of water
f = permissible compressive stress
h = depth of the water at the toe
h_s = height of the silt
K_a = active earth pressure coefficient
γ′ = weight of the silt under water
h_w = height of the waves
F = length of the lake along the wind, km
k_h = earthquake as a share of gravity, sideways
k_v = earthquake as a share of gravity, up or down
W = weight of the dam
ΣV = all upright forces
ΣH = all sideways forces
e = distance from the middle of the base
q = grip between dam and rock, kN/m²
α = angle of the back face
p = water pressure at the toe
σ₁ = largest stress
σ_toe = upright stress at the toe
τ = shear stress
x = distance behind the crest
y = distance below the crest
H_d = height of the water above the crest in the design flood
Q = flow over the spillway
C = weir number
L = length of the crest

## 11.10$
U = uplift of the water below the dam

## 11.10%
q = how hard the concrete holds to the rock
x = distance behind the crest
H_lim = greatest height of a low dam
U = uplift on each metre of the dam

## 11.10@its curve below the crest
H = height of the water above the crest, m

## 11.10@wave height: h_w
V = speed of the wind, km/h

## 11.10~
U = uplift of the water below the dam
W = weight of the dam
P = push of the water
B = width of the base
H = height of the dam

## 11.11
P = width of the river in regime, m
Q = flood discharge, m³/s
R = normal scour depth below flood level, m
f = silt factor
HFL = highest flood level
q = flow for each metre of width

## 12.1
P_n = population after n decades
P₀ = last census count (in the logistic formula: the first of the three counts)
P₁ = the second of three counts at equal distances in time
P₂ = the third of three counts at equal distances in time
P_s = saturation population: the number at which the town is full
n = number of decades from the last count
r = growth in a decade, in percent
x = average increase in a decade
y = average change of the increase from one decade to the next
P = population in thousands (in the fire formulas); power in kW (for pumps)
p = highest use in t days, in percent of the yearly average
t = length of time, days (in fire and peak formulas); thickness of the pipe wall, or closing time of the valve (in water hammer)
h_f = head lost by friction, m
f = friction factor of the pipe (Darcy)
L = length of the pipe, m
V = speed of the water, m/s
D = diameter of the pipe, m
Q = flow, m³/s (in the fire formulas: litres per minute)
g = acceleration of gravity, 9.81 m/s²
H = total head that the pump has to overcome, m
γ_w = weight of water, 9.81 kN/m³
η = efficiency of pump and motor together
ML = million litres
BHP = brake horsepower: power given to the shaft of the pump
WHP = water horsepower: power that ends up in the water
hp = horsepower, a unit of power: metric 735.5 W, British 745.7 W
kW = kilowatt, 1000 W
c = speed of the pressure wave, m/s
K = bulk modulus of water: how hard it is to squeeze, about 2100 N/mm²
K′ = bulk modulus of water and pipe wall together, N/mm²
E = modulus of elasticity of the pipe wall, N/mm²
ρ = density of water, 1000 kg/m³
Δp = rise in pressure, N/m²
T_c = critical time: the wave runs to the far end and back, s
μ = Poisson's ratio of the pipe wall
A = inside area of the pipe, m²
C_H = Hazen-Williams coefficient: smoothness of the pipe
R = hydraulic radius: area of the water/wetted perimeter, m
S = slope of the pressure line: head lost per metre
σ = pull in the pipe wall, N/mm²
σ_w = working stress of the pipe material, N/mm²
p_s = normal pressure in the pipe, N/mm²
# 12.1 = π² g/8
# 0.7355 = 75 kg lifted 1 m in a second: 75 × 9.807/1000
# 1.36 = 1/0.7355
# 0.7457 = 550 foot-pounds in a second, in kW
# 1.341 = 1/0.7457
# 0.97 | 1.22 = limits that Lea found for the cheapest pipe
! m

## 12.1$
! s
Δh = rise of the pressure, as metres of water
! N

## 12.1%
H_lift = height to which the water is lifted
n = number of decades from the last census; in the S-curve, a growth number found from three counts

## 12.1&
r = average increase, in %
r₀ = last increase, in %
d = average decrease of the percentage
e = 2.718, the base of natural logarithms
t₁ = years between two counts
m = (P_s − P₀)/P₀
f′ = coefficient of friction, f/4

## 12.1$@A town that will be full
P = population
n = growth rate in the logistic curve, per year
t = years since the first count

## 12.1$@A valve that is closed
t = time in which the valve closes, s; t_wall is the thickness of the wall
! m

## 12.1$@For how many years is the plant
n = number of years
x = increase in one year

## 12.1$@Power of a pumping station
P = power, kW

## 12.1@P = P₀ + n x @@ P = P₀ × factor @@ P = P₀ + the next
P = population

## 12.2
CaCO₃ = calcium carbonate (limestone); hardness and alkalinity are reported as if they were this
Ca = calcium
Mg = magnesium
Na = sodium
Al = aluminium
Fe = iron
HCO₃ | HCO₃⁻ = bicarbonate
CO₃ | CO₃²⁻ = carbonate
OH = hydroxide
H⁺ = hydrogen ion: the more of them, the more acidic the water
H₂CO₃ = carbonic acid: CO₂ dissolved in water
CO₂ = carbon dioxide
P = alkalinity found with phenolphthalein, down to pH 8.3, mg/L as CaCO₃
T = total alkalinity, down to pH 4.5, mg/L as CaCO₃
meq = milliequivalent: the mass in mg divided by the equivalent weight
TON = threshold odour number
TDS = total dissolved solids
MPN = most probable number of coliform bacteria in 100 mL
n = number of positive tubes
V_neg = volume of water in the negative tubes, mL
V_all = volume of water in all the tubes counted, mL
µS = microsiemens: a unit for how well the water conducts electricity
w_i = weight of one test, 1 to 5
W_i = its share of all the weights
C_i = measured value
S_i = limit for this value
q_i = quality rating of one test
WQI = water quality index
N₁ = strength of the acid or alkali that you add
V₁ = volume of the acid or alkali that you add
N₂ = strength of the sample
V₂ = volume of the sample
pH = how sour the water is: 7 is neutral, less is acid
pOH = the same measure for OH⁻
[H⁺] = moles of hydrogen in one litre
[OH⁻] = moles of hydroxide in one litre
Mn²⁺ = manganese dissolved in the water
OH⁻ = hydroxide
Mn(OH)₂ = manganese hydroxide
MnO₂ = manganese dioxide
O₂ = oxygen
H₂O = water
# 14 = the two always add up to 14, because [H⁺] × [OH⁻] = 10⁻¹⁴
# 17 000 = mg in one mole of OH⁻ (16 + 1 = 17 g)
L = litre
g = gram

## 12.2$
TH = total hardness
V_s = volume of the sample, mL
V = volume of the sample, L
! I
K⁺ = potassium
K = potassium
SO₄²⁻ = sulphate
Cl⁻ = chloride

## 12.2&
! E

## 12.2$@Alkalinity with two
V₁ = acid used until the first change of colour, mL
V₂ = acid used until the second change of colour, mL

## 12.3
! W
V_s = settling velocity: the constant speed at which a grain sinks
V₀ | V_0 = surface overflow rate, Q divided by A
Q = flow
A = area of the tank or filter, seen from above
L = length of the tank
B = width of the tank
H = depth of the tank
d = diameter of the grain
D = diameter of a round tank
G = specific gravity of the grain; in stirring: velocity gradient, per second
γ_w = weight of water, 9.81 kN/m³
ν = kinematic viscosity of water, 1.0 × 10⁻⁶ m²/s at 20 °C
μ = viscosity of water, 0.001 N·s/m² at 20 °C
g = acceleration of gravity, 9.81 m/s²
Re = Reynolds number: small means smooth flow
C_D = drag coefficient
A_p = area of the paddles
V_r = speed of the paddle relative to the water
ρ = density of water
P = power put into the water, W
V = volume of the tank
t = time
Gt = velocity gradient times time
h = pressure needed to lift the sand, in metres of water
z = depth of the sand
z_e = depth of the sand while it's being washed
n = porosity (share of the gaps) of the sand
n_e = porosity (share of the gaps) of the sand while it's being washed
V_B = upward speed of the wash water
D₁₀ = size below which 10 % of the sand lies
D₆₀ = size below which 60 % of the sand lies
N = living germs after the time t
N₀ = living germs at the start
k = rate at which germs die, per minute
C = concentration of chlorine
Ct = concentration times time
HOCl = hypochlorous acid (strong) and hypochlorite (weak): the two forms of free chlorine
Cl₂ = chlorine
HCl = hydrochloric acid
HCO₃ = bicarbonate
Mg = magnesium
CaCO₃ = calcium carbonate (limestone)
pK = pH at which half of the chlorine is HOCl, 7.5
F_D = force of the water on the paddles, N
V_p = speed of the paddle, m/s
φ = shape factor of the sand grain
f = friction factor of the sand bed
h_f = head lost in the bed, m
λ = filter constant: share caught per metre of depth
C_in = concentration of particles going in
C_out = concentration of particles coming out
K = rate constant
I = strength of the light
C_s = largest amount of the gas that the water can hold
Z = zeolite or resin
x = part of the water that flows past the softener
Al₂(SO₄)₃ = aluminium sulphate, alum
Ca(HCO₃)₂ = calcium bicarbonate, the temporary hardness
Al(OH)₃ = aluminium hydroxide, the sticky flocs
CaSO₄ = calcium sulphate
CO₂ = carbon dioxide
H₂O = water
O₂ = oxygen
FeSO₄ = ferrous sulphate
Ca(OH)₂ = slaked lime
Fe(OH)₂ = ferrous hydroxide
Fe(OH)₃ = ferric hydroxide, heavy flocs
Fe₂(SO₄)₃ = ferric sulphate
FeCl₃ = ferric chloride
Na₂Al₂O₄ = sodium aluminate
CaAl₂O₄ = calcium aluminate, the flocs
Na₂CO₃ = sodium carbonate, soda ash
v = speed of the water towards the bed, m/s
OCl⁻ = hypochlorite, a weaker killer than HOCl
pH = how sour the water is: 7 is neutral, less is acid
e = 2.718, the base of natural logarithms
MgSO₄ = magnesium sulphate
Mg(OH)₂ = magnesium hydroxide
Na₂SO₄ = sodium sulphate
Na₂Z = zeolite loaded with sodium
CaZ = zeolite loaded with calcium
NaHCO₃ = sodium bicarbonate
NaCl = common salt
CaCl₂ = calcium chloride

## 12.3$
! m s
r = share that is caught
F = force on the paddles, N
q = flow in an hour
ML = million litres
M = chlorine used in a day
C₁ = chlorine before the change
C₂ = chlorine after the change
Q₁ = flow before the change
Q₂ = flow after the change
M₁ = chlorine per day before the change
M₂ = chlorine per day after the change
t₁ = contact time before the change
t₂ = contact time after the change
Ca²⁺ | Ca = calcium
Na⁺ = sodium

## 12.3%
! ML
C₁ | C₂ = dose before and after
Q₁ | Q₂ = flow before and after

## 12.3&
C₀ = concentration at the top of the bed
e = 2.718, the base of natural logarithms
D = diameter of the tank
C = concentration of particles, or of chlorine
n = porosity of the sand; for chlorine, a power near 1

## 12.3$@More water through the same
D = diameter of the pipe
L = length of the pipe
n = a power, here 1

## 12.3$@Sand filters for a town
N = number of beds

## 12.3@dC/dt
C = concentration of the dissolved gas
K = how quickly the gas goes over

## 12.3@dC/dz
C = concentration of the particles at the depth z

## 12.4
! s
V = speed of the water in the pipe
Q = flow
ΔQ = correction of the flow
C = smoothness of the pipe in the Hazen–Williams formula: 130 new, 80 old and rusty
R = hydraulic radius: area divided by the wetted edge, D/4 for a full pipe
S = loss of head per metre of pipe
h_f = loss of head by friction, m
D = inner diameter of the pipe
L = length of the pipe
r = resistance of a pipe: loss of head when Q is 1
f = friction factor of the pipe
a = speed of the pressure wave, about 1000 m/s
g = acceleration of gravity, 9.81 m/s²
Δh = sudden rise of the head
t = thickness of the pipe wall
p = pressure in the pipe
σ = stress that the material may take
Σ = sum around the ring
CaCO₃ = calcium carbonate (limestone)
ML = million litres
AB | BC | CD | DA = the pipes of the ring, named by their ends
n = power of the flow in the loss, for example 1.85

## 12.4$
! A B CA AC m
h = loss of head in a pipe
Q₁ = flow in the old pipe
Q₂ = flow in the new pipe
D₁ = diameter of the old pipe
D₂ = diameter of the new pipe

## 12.4&
L_i = length of each pipe
D_i = diameter of each pipe
pH = how sour the water is
pH_s = pH at which the water neither dissolves nor deposits lime
p = pressure inside the pipe
σ = allowed stress of the wall
t = thickness of the wall

## 12.4$@Is the pressure high
n = number of floors

## 12.4$@One round of Hardy Cross
! C

## 12.5
V = speed of the water
V_c = speed that keeps a grain of sand moving
Q = flow
n = roughness in Manning's formula, 0.013 for concrete
R = hydraulic radius: area of the water divided by the length of wall it touches
S = slope of the sewer
D = inner diameter of the sewer
y = depth of the water in the sewer
α = angle at the centre between the two ends of the water surface, in radians
K = stickiness of the grit, about 0.06
f = friction factor of the pipe, about 0.03
G = specific gravity of the grain, 2.65 for sand
g = acceleration of gravity, 9.81 m/s²
d = size of the grain
C = runoff coefficient: the share of the rain that runs off
I = intensity of the rain, mm per hour
A = area that drains to this point, in hectares
t = time of concentration, in minutes
a = number in the rain formula: 30 up to 20 minutes, 40 above
b = number in the rain formula: 10 up to 20 minutes, 20 above
H₂S = hydrogen sulphide
ML = million litres
θ = half of the angle at the centre that the water covers, radians
r = radius of the pipe, m
P = wetted perimeter, m
A₁ = area of the first kind of surface
C₁ = its runoff coefficient
A₂ = area of the second part
C₂ = runoff coefficient of the second part

## 12.5$
L = length of the drain
t_f = time in the drain
C_i = runoff coefficient of each strip
b_i = width of each strip
t_c = time of concentration
t_i = time to the inlet

## 12.5%
T = width of the water surface
t_c = time of concentration
t_i = time to the inlet
L = length of the drain
V = speed of the water

## 12.5&
S_s = slope for the same cleaning effect
γ = unit weight of water
C_i = runoff coefficient of each part
A_i = area of each part
y = depth of the water
α = angle at the centre between the ends of the water surface, radians
A_f = area of the full pipe
R_f = hydraulic radius of the full pipe
V_f = speed of the full pipe
Q_f = flow of the full pipe
a | b = numbers of the rain formula
A = area of the water in the pipe; in the rain formula, the area that drains, hectares

## 12.5@A = (r²/2)(2θ @@ R = A/P = (r/4θ)
A = area of the water in the pipe, m²

## 12.6
BOD₅ = oxygen that bacteria use in 5 days at 20 °C, mg/L
L₀ = ultimate BOD: all the oxygen that bacteria need in the end
L_t = BOD that is left after t days
y_t = BOD that has been used after t days
k = rate of the reaction, per day
k_T = rate at the temperature T
k₂₀ = rate at 20 °C
T = temperature in °C
t = time in days
e = 2.718, the base of natural logarithms
S = relative stability, percent
DO₁ = dissolved oxygen in the bottle at the start
DO₂ = dissolved oxygen in the bottle at the end
V_bottle = volume of the bottle
V_sample = volume of the sewage in it
H₂S = hydrogen sulphide
CO₂ = carbon dioxide
H₂O = water
O₂ = oxygen
C₆H₁₂O₆ = glucose, a sugar
x = short for e^(−2k)
y₂ = BOD after 2 days, mg/L
y₄ = BOD after 4 days, mg/L
COD = oxygen needed to burn all the dirt chemically, mg/l
! m

## 12.6$
DO_i = oxygen at the start, mg/L
DO_f = oxygen at the end, mg/L
p = share of sewage in the bottle
DOsewage = oxygen in the sewage
DOwater = oxygen in the dilution water
θ = factor for one degree, 1.047
y₅ = oxygen used up in five days
C₆H₆ = benzene
C = concentration
ThOD = theoretical oxygen demand

## 12.6%
y = oxygen used up after t days
! A
y₅ = BOD used up in five days

## 12.6&
DO = dissolved oxygen, mg/L
V_s = volume of the sample
DO_s = oxygen of the sample
V_d = volume of the dilution water
DO_d = oxygen of the dilution water
D₁ = oxygen in the bottle at the start
D₂ = oxygen in the bottle at the end
B₁ | B₂ = the same in the bottle with seed only
P = share of the sample in the bottle
! B
TOD = total oxygen demand
COD = chemical oxygen demand
g = gram

## 12.6$@Oxygen demand from the
C = carbon

## 12.7
! m
Q = flow of sewage, m³ per day
Q_r = flow of the river
Q_s = flow of the sewage
C_r = concentration in the river
C_s = concentration in the sewage
C = concentration after mixing
L = BOD that is still left
L₀ = ultimate BOD after mixing with the river, mg/L
D = oxygen deficit: how much is missing from the most the water can hold
D₀ = oxygen deficit just after mixing
D_c = largest deficit
t_c = time until the lowest oxygen, days
k_d = rate at which bacteria use the oxygen, per day
k_r = rate at which air brings in oxygen, per day
e = 2.718, the base of natural logarithms
V = volume of the tank
X = concentration of the bacteria (sludge) in the tank
X_R = concentration of the sludge at the bottom of the settling tank
Q_R = flow of the return sludge
S₀ = BOD₅ of the water that enters
S = BOD₅ of the cleaned water
Y = yield: kg of new bacteria from 1 kg of BOD₅
θ = sludge age: how long the bacteria stay in the plant, days
k_e = share of the bacteria that uses itself up per day
F/M = food per day for each kg of sludge
SVI = sludge volume index, mL per gram
η = efficiency, percent
W = BOD₅ load, kg per day
F = factor for the return flow of the trickling filter
R = return flow divided by the sewage flow
V₂ = volume of the sludge after
p₁ = water content before, percent
p₂ = water content after, percent
t = time in days
V_s = speed between the bars, m/s
V_a = speed in front of the screen, m/s
h_L = head lost at the screen, m
n = number of bars
s = gap between two bars, m
H = depth of the water, m
V_c = critical speed: above it, settled sand is picked up again
K_c = constant, 3 to 4.5
G = specific gravity
d = size of the grain, m
k₀ = largest possible growth rate, per day
K_s = amount of food at which the bacteria grow at half the largest rate
Q_w = waste sludge, m³ a day
X_u = concentration of the waste sludge, mg/L
X_e = solids in the clean water, mg/L
S_e = BOD after the filter, mg/L
η₁ = efficiency of the first stage
η₂ = efficiency of the second stage
W₁ = BOD load of the first stage, kg a day
W₂ = BOD load of the second stage, kg a day
V₂ = volume of the second stage, hectare-metres (filters); volume of the digested sludge (sludge)
F₂ = recirculation factor of the second stage
Q_L = water load on the bed
q = water that the soil takes, litres per m² and day
P_s = share of solids in the sludge, %
P_w = share of water in the sludge, %
S_o = specific gravity of the organic part
S_m = specific gravity of the mineral part
S_sl = specific gravity of the whole sludge
S_s = specific gravity of the solids
B = width of the grit chamber, m
v = speed of the water through it, m/s
h = depth of the water, m
T = temperature of the sludge or sewage, °C
O₂ = oxygen
CO₂ = carbon dioxide
NH₃ = ammonia
CH₄ = methane
k = how quickly the bacteria work, per day
F₁ = recirculation factor of the first filter
K = how easily the sewage is cleaned, a number from tests
V₁ = volume of the sludge before

## 12.7$
C_w = concentration of the sewage
Q_w = flow of the sewage
DOsat = oxygen: the most that the water can hold
DOmix = oxygen: what it has after mixing
x = distance down the river
MLSS = sludge in the tank, mg/L
SS = suspended solids
M₁ = dry solids before, kg a day
M₂ = dry solids after, kg a day
G₁ = specific gravity of the sludge before
G₂ = specific gravity of the sludge after
ρ_w = density of water
p = share of water in the sludge
S_in = BOD₅ that enters, mg/L
S_out = BOD₅ that leaves, mg/L

## 12.7%
D = oxygen deficit: how much is missing; for the filter with plastic: depth of the filter
n = a number of the filter
G = specific gravity
K = how easily the sewage is cleaned
N = nitrogen
P = phosphorus
g = gram
DO_sat = oxygen that the water can hold
DO_mix = oxygen in the river just after mixing
x = distance below the outfall
M = mass of the dry solids
p = share of water in the sludge
ρ_w = density of water
V = volume of the tank or of the sludge; for the river and the grit chamber, the speed of the water

## 12.7&
V_r = speed at which the oil rises
f = self-purification factor
V = volume of the tank; for the grit chamber, the speed that lifts the sand

## 12.7$@Data from a running
V = volume of the tank, m³

## 12.7$@Oxygen three stages
V = speed of the river

## 12.7$@Size of a digester
V = volume of the digester, m³

## 12.7$@Trickling filter
V = volume of the bed, hectare-metres

## 12.7@S_e/S₀ = e^
D = depth of the filter, m
n = number from tests with the filter

## 12.7@V = 60.6 (G
V = speed at which the sand sinks, cm/s
d = size of the grain, cm

## 12.7@W₁ = 50 000 m³ @@ η₁ = 100/(1
V₁ = volume of the first stage, hectare-metres

## 12.7@open width needed
Q = flow of sewage, m³/s

## 12.7@q = 130/√t
t = minutes in which the water in the test hole falls by 1 cm

## 12.7@speed between the bars: V_s
Q = flow of sewage, m³/s
θ = slope of the screen

## 12.8
! m
BOD₅ = oxygen that bacteria use in 5 days at 20 °C
COD = oxygen for all the organic matter, measured with a chemical
r = litres of rinse water for each litre of water in the cloth
q = milligrams of dye held by one gram of carbon
C = dye that is left in the water, mg/L
c = salt in the water, mol per litre
π = osmotic pressure (here not 3.14)
R = gas constant
T = temperature in kelvin (°C + 273)
K | n = constants of the isotherm, measured in the laboratory
i = number of particles that one unit of salt makes in water
V = volume of the tank
H⁺ = the part of acid that makes water acidic
NaCl = table salt
N = nitrogen
P = phosphorus
OH⁻ = hydroxide, the part that makes water alkaline

## 12.8$
! A B a
pH = how sour the water is: 7 is neutral
NaOH = caustic soda
H₂O = water
Q_i = volume of each shift
C_i = BOD₅ of each shift
Cr(OH)₃ = chromium hydroxide
Cr³⁺ = chromium
O = oxygen
H = hydrogen
Q = flow, m³ a day
ρ = density of the wet sludge
η = share that is removed
UASB = upflow sludge tank without air

## 12.8%
pH = measure of acid: 7 is neutral, less is acid
Q = waste water of a day

## 12.8&
q_m = most dye that one gram can hold
b = a number of the isotherm

## 12.8$@Chromium from a tannery
C = chromium in the water, mg/L
Cr = chromium

## 12.9
ρ = density, kg/m³
T = time for one trip of the truck, hours
P = time for picking up and putting back the container, hours
s = time at the site, hours
a | b = constants of the driving time, measured for the town
x = distance there and back in km (in the compost sum: tonnes of leaves)
C/N = parts of carbon for one part of nitrogen
i = hydraulic gradient: loss of head for each metre
q = water that seeps through, m³ per day
t = tonne, 1000 kg
CO₂ = carbon dioxide
CO = carbon monoxide
H₂ = hydrogen
M = moisture, %
W = mass of the sample as delivered
D = mass after drying at 105 °C
BF = part of the organic matter that can rot
LC = lignin, % of the dry organic mass
C = carbon
H = hydrogen
O = oxygen
N = nitrogen
S = sulphur
CH₄ = methane
k = permeability of the clay, m/s
A = area of the landfill, m²
g = gram

## 12.9$
NH₃ = ammonia
SO₂ = sulphur dioxide
NO₂ = nitrogen dioxide
O₂ = oxygen
m = mass
mC = mass of carbon, g
mH = mass of hydrogen, g
mO = mass of oxygen, g
mN = mass of nitrogen, g
w = share of water

## 12.9%
E = energy of the waste as it's thrown away
O₂ = oxygen
a = moles of carbon; for the truck: a number of the driving time
b = moles of hydrogen; for the truck: hours for each km
c = moles of oxygen in the waste
d = moles of nitrogen
a | b = constants of the driving time, measured for the town
w | w_i = share of water
m_i = mass of each part
Σm_i = mass of all parts together

## 12.9&
pH = how sour it is: 7 is neutral
a = number of C atoms
b = number of H atoms
c = number of O atoms
d = number of N atoms
ρ_i = density of each part

## 12.9$@Methane from one
a = moles of carbon
b = moles of hydrogen
c = moles of oxygen
d = moles of nitrogen

## 12.9$@Mixing sewage sludge
m_i = mass of each part
w_i = share of water in each part
x = tonnes of sludge

## 12.9@8 hours with 15 %
N = number of trips

## 12.10
! K dB
M = mass of one mole, grams
I = index of one pollutant; for sound: energy that passes through 1 m² each second
I₀ = the weakest sound that can be heard, 10⁻¹² W/m²
I_lo = index at the lower corner
I_hi = index at the upper corner
C_lo = concentration at the lower corner
C_hi = concentration at the upper corner
C = concentration, µg/m³ or g/m³
z = height above the ground, km
h = height of the chimney, m
Δh = plume rise: how much further the smoke goes up by itself
H = chimney height and plume rise together
Q = what comes out: kg/h, t/h or g/s, as stated; for a precipitator the flow of gas in m³/s
V = speed of the smoke in the chimney, m/s
d = inside diameter of the chimney, m
u = wind speed, m/s
T_s = temperature of the smoke, kelvin
T_a = temperature of the air, kelvin
p = pressure: of the air in mbar (chimney), of the sound in pascals (noise)
p₀ = the weakest sound pressure that can be heard, 20 µPa
σ_y = how far the smoke has spread to the side, m
σ_z = how far the smoke has spread up and down, m
η = efficiency
w = speed at which dust moves to the plate, m/s
A = area of the plates, m²
e = 2.718, the base of natural logarithms
L = sound level in decibels, dB
L₁ = sound level at the distance r₁
L₂ = sound level at the distance r₂
r₁ | r₂ = distances from the source, m
L_i = each single level
t_i = how long that level lasts
L_eq = constant level with the same energy
SO₂ = sulphur dioxide
CO = carbon monoxide
CO₂ = carbon dioxide
PM2.5 = dust smaller than 2.5 µm
PM10 = dust smaller than 10 µm
S = sulphur
R = gas constant, 0.0821 L·atm/(mol·K)
u₁ = wind speed at the lower point, m/s
u₂ = wind speed at the higher point, m/s
z₁ = height of the lower point, m
z₂ = height of the higher point, m
y = distance to the side of the plume, m
λ = wavelength, m
f = frequency, Hz
ρ = density of the air, about 1.2 kg/m³
c = speed of sound, 343 m/s
L_avg = average sound pressure level, dB
N = number of readings
T = temperature in kelvin
NO₂ = nitrogen dioxide
NO = nitric oxide
O = a single atom of oxygen
O₂ = oxygen
O₃ = ozone

## 12.10$
η_new = efficiency that you want
v = speed of the gas through the cloth

## 12.10%
L_i = level of each sound
! Σ10
v = speed of the air through the cloth

## 12.10$@Number of filter bags
d = diameter of a bag, m
L = length of a bag, m

## 12.10@volume of one mole
p = pressure of the air, atm

## 12.11
N/P = grams of nitrogen for each gram of phosphorus
T = temperature of the earth in kelvin
σ = Stefan and Boltzmann's constant, 5.67 × 10⁻⁸ W/(m² K⁴)
E_n = energy that reaches the level n of the food chain
E₀ = energy in the plants
n = number of steps in the food chain above the plants
CO₂ = carbon dioxide
N₂O = nitrous oxide, from fertiliser and from treatment plants
CH₄ = methane
CFC = gases with chlorine and fluorine, once used in fridges and spray cans
K = kelvin: °C + 273
CFCl₃ = a CFC, the gas of old refrigerators
CFCl₂ = what's left of it after losing one chlorine
Cl = a chlorine atom
O₃ = ozone
ClO = chlorine monoxide
O₂ = oxygen
O = a single atom of oxygen

## 12.11$
R1 | R2 | R3 = the three rivers
Q_i = flow of each river
C_i = concentration of each river
! m
E = energy that the eagle needs
W = phosphorus that enters in a year
v = speed at which phosphorus sinks to the bottom
A = area of the lake

## 12.11%
C = concentration
Q = flow
S = sunlight, W/m²
T = temperature, kelvin
v = speed at which the substance settles
A = area of the lake
W_max = largest load the lake can bear in a year
C_max = highest concentration allowed
W = load that comes into the lake in a year

## 12.12
GW = gigawatt: a million kilowatts

## 13.1
L = length of road needed
R = radius of the curve, m
N = the road falls 1 in N
A = area, km²
W = width of the road, m
x = distance from the middle of the road, m

## 13.1%
A = area, km²
W = width of the road, m
x = distance from the middle of the road, m

## 13.1$@How long must the road
h = height to climb, m
L = length of the road, m

## 13.2
W_m = mechanical widening, because the rear wheels cut the corner, m
W_ps = psychological widening, because drivers keep more distance, m
HSD = head-light sight distance: how far the driver must see at night
OSD = overtaking sight distance
ISD = intermediate sight distance
L = length of the vehicle from axle to axle, m
e = superelevation: how much the road is banked
f = sideways friction between tyre and road
V = speed, km/h
v = speed, m/s
R = radius of the curve, m
e_max = most banking allowed
SSD = stopping sight distance
t = reaction time, s
n = slope of the road, %; for widening, number of lanes
l = wheelbase of the longest vehicle, m
U = speed after slowing down, km/h
s = length of the skid marks, m
v_B = speed of the slow car, m/s
d₁ | d₂ | d₃ = the three parts of the overtaking distance
T = time for overtaking
a = acceleration
α | β = numbers of the car; in the bend, α is the angle at the centre
v₀ = speed at the beginning, m/s
b = distance between the wheels
h = height of the centre of gravity, or of the object on the road
H = height of the driver's eye
m = distance from the middle of the road to the rock
d = distance from the middle of the road to the middle of the inner lane
S = sight distance
L_t = length of the transition curve
C = how quickly the sideways acceleration may grow, m/s³
N = change of the slope; for the tilt, it rises 1 in N
W = width of the road
W_e = extra width in the bend
n₁ = first slope
x = distance along the tangent
y = distance below the tangent
V_B = speed of the slow car that is overtaken, km/h
# 127 = 3.6² × 9.81: it turns km/h into m/s and puts in g
# 225 = 127/0.75²: only 75 % of the speed is counted
# 75 = share of the speed that is counted, %
# 0.15 = most sideways friction that the design may count on

## 13.2$
VPI = where the two slopes meet
VPC = where the curve begins
VPT = where the curve ends

## 13.2%
s = gap between two cars, m
v_B = speed of the slow car that is overtaken, m/s
V_B = the same speed in km/h
n = slope of the road, %; for the extra width: number of lanes
h = height of the centre of gravity
b = distance between the wheels
L = length of the curve; for the extra width: distance between the axles
t = time, for the driver: time to react
L_s = length of the transition curve
f = friction between tyre and road

## 13.2&
OSD = overtaking sight distance
ISD = intermediate sight distance
L_c = length of the curve
v_b = speed of the slow car, m/s
f = friction of the tyres
e = superelevation
L = length of the transition or of the vertical curve, m
h = height of the object on the road

## 13.2$@Four short ones
! A

## 13.2@4.4 = (√ @@ dip: 1 in 30 @@ below the tangent at the distance x @@ 1 in 30 up, 1 in 20 down
L = length of the vertical curve, m

## 13.2@SSD = v t @@ at 80 km/h = 22.2 @@ from class: 90 km/h = 25 m/s @@ 12.2 m of marks
f = friction of the tyres along the road

## 13.2@in m/s: SSD = v t @@ distance = V t/3.6
f = friction of the tyres along the road
n = slope of the road, %
U = speed you slow down to, km/h

## 13.2@d₁ = v_B t @@ s = 0.7 v_B @@ a = 0.833
s = gap between the two cars, m
v_B = speed of the slow car B, m/s
V_B = speed of the slow car B, km/h
a = acceleration of the overtaking car A, m/s²

## 13.2@v = (α/β)(1
e = 2.718, the base of natural logarithms
t = time since the start, s
v = speed at the time t
α | β = numbers of the car

## 13.2@curve shorter: α/2 @@ from class: R = 400 m, L = 200 m
L = length of the curve, m
α = angle at the centre of the bend, in radians

## 13.2@curve longer than the sight distance @@ our bend, R = 200 m, S = 127 m
α = angle at the centre of the bend, in radians
S = sight distance, m

## 13.2~
θ = slope angle of the banked road
m = mass of the car, kg
W = weight of the car, N

## 13.3
GmbPs = density of the pressed sample (Gmb) times the share of stone in it (Ps)
V_a = air voids, %
G_mm = specific gravity of the mix if it had no air
G_mb = specific gravity of the compacted mix
VMA = voids in mineral aggregate: gaps between the stones
P_s = share of stone in the mix, %
G_sb = specific gravity of the stones
VFB = voids filled with bitumen
CBR = California bearing ratio
M₁ = mass of the first kind of stone
M₂ = mass of the second kind of stone
M_b = mass of the bitumen
G₁ | G₂ | G_b = their specific gravities
G = specific gravity
C = mass of water that fills the pot, kg
# 100 = makes it a percentage
W = mass of the stones in the pot, kg

## 13.3%
W = weight of the stones that fill the pot
C = weight of the water that fills the pot
G = specific gravity of the stones

## 13.3$@How strong is the soil
P = load on this soil, kg
P_s = load on crushed stone, kg

## 13.4
W = axle load, kN
W_s = standard axle load, 80 kN
VDF = vehicle damage factor: standard axles one truck is worth
N = standard axles in the design life
A = trucks per day at the start
r = yearly growth of traffic
n = design life, years
D = share of trucks in the busiest lane
F = vehicle damage factor
EALF = damage of one axle compared with a standard axle
msa = million standard axles
P = lorries a day when counted; for two wheels, load of one wheel
x = years until the road opens
ESWL = load of one wheel that presses as hard as two
z = depth
d = gap between the two tyres
S = distance between the middles of the two tyres
# 365 = days in a year

## 13.4$@How many axles
p = share of the axles
W = load of the axle, kN
F = damage factor of one lorry

## 13.5
σ_c = stress at the corner
P = wheel load
h = slab thickness
a = radius of the tyre's contact area
l = radius of relative stiffness
E = Young's modulus of concrete
μ = Poisson's ratio
k = modulus of subgrade reaction: how springy the ground is
α = how much concrete grows for each °C
ΔT = temperature difference between top and bottom
γ = unit weight of concrete
L = slab length
f = friction between slab and base
p = pressure under the plate or the tyre
k₁ = value of the first plate
k₂ = value of the second plate
d₁ = width of the first plate
d₂ = width of the second plate
b = radius over which the load spreads inside the slab
C | C_x | C_y = Bradbury's numbers
σ_s = stress allowed in the steel
A_s = area of the steel
B = width of the slab
d = thickness of one bar
τ = how hard the concrete holds the bar
σ = stress in the concrete, kg/cm²

## 13.5&
C = Bradbury's number

## 13.5@distance between contraction joints
σ = pull that the concrete may have, kg/cm²

## 13.6
C = length of one whole round of the traffic light, s
v = speed
v_f = free speed: speed on an empty road
k = density: vehicles per km
k_j = jam density: bumper to bumper
q = flow, vehicles per hour
q_max = largest possible flow
C₀ = best cycle length, s
L = time lost in each cycle, s
Y = sum of the critical flow ratios
P(h ≥ 10 s) = chance that a gap is 10 s or longer
P = probability
h = gap between vehicles, s; in the speed groups, the width of a group
e = 2.718, the base of natural logarithms
V_f = speed on an empty road, km/h
n = number of the curve, or how many vehicles
V₀ = speed of your own car; for Greenberg, speed at the greatest flow
S = distance from car to car, m
q₁ = flow in the thin stream that arrives, vehicles per hour
q₂ = flow in the thick stream ahead, vehicles per hour
k₁ = density of the thin stream that arrives, vehicles per km
k₂ = density of the thick stream ahead, vehicles per km
Q = what a roundabout can take in an hour
w = width between two arms, m
l = length between two arms, m; in the speed groups, the lower end of the group
p = share that must cross over
a | b | c | d = vehicles on the four ways through one piece of the roundabout
R = red time
g = green time
s = cars that can go each second
λ = how many come each second, on average
t = time
V = speed, km/h
ΣV = all speeds added up
f₁ = vehicles in the largest group
f₀ = vehicles in the group before it
f₂ = vehicles in the group after it
f = vehicles in the group with the middle one

## 13.6$
g₁ = green time of the main road, s
g₂ = green time of the cross road, s

## 13.6%
f = how many cars are in the class with the median
f₁ = how many cars are in the largest class
f₀ = how many are in the class before it
f₂ = how many are in the class after it
h = width of one class; for gaps: gap between two vehicles, s
l = lower end of the class; for the roundabout: length between two arms, m
g = green time
C = length of one round of the light
n = number of vehicles or readings; in V = V_f [1 − (k/k_j)ⁿ], the power of the curve

## 13.6&
x = vehicles met going against the traffic
y = net number overtaking you
t_a = time against the traffic
t_w = time with the traffic
y_i = flow divided by capacity in each phase
C₀ = best length of the cycle, s

## 13.6@Q = 280 w (1 @@ from class, vehicles an hour
e = average width of the entry, m

## 13.6@the queue is gone after @@ C = 60 s, red R
v = cars that arrive each second

## 13.7
MDD = maximum dry density
OMC = optimum moisture content
GSB = granular sub-base
WMM = wet mix macadam
DBM = dense bituminous macadam
BC = bituminous concrete
w = share of water in the earth, compared with the dry earth

## 13.7%
D = deflection to design for

## 13.7&
σ = standard deviation
! IRI

## 13.7$@Is this layer
V = volume of the hole, m³
M_s = mass of the sand in the hole, kg
ρ_s = density of the sand, kg/m³
M = mass of the earth out of the hole, kg
ρ = density of the earth with its water, kg/m³
ρ_d = dry density, kg/m³
w = share of water

## 13.8
e = cant: height of the outer rail above the inner
G = distance between rail centres, mm
V = speed, km/h
R = radius of the curve, m
V_max = highest safe speed
C_d = cant deficiency: shortfall of cant that is allowed
D = degree of the curve
μ = friction between wheel and rail
BG = broad gauge
c = length of the string, m
e_d = lack of tilt, mm
L = length of the transition or of the rail
x = distance along the straight line
y = distance away from it
W = weight of the train
N = number of the slope or of the turnout, 1 in N
n = number of driving axles
α = angle of the crossing; for heat, how much steel gets longer
d = gap at the thick end of the tongue, m
M = length of a rail, m
ΔT = change of temperature, °C
E = elastic modulus of the steel
! m
# 127 = 3.6² × 9.81: it turns km/h into m/s and puts in g
# 1750 = 360 × 30.5/(2π)
# 30.5 = length of the chord, 100 feet in metres

## 13.8$
W = weight on the driving wheels, tonnes

## 13.8%
D = degree of the curve; for the crossover: distance between the two tracks
N = number of the turnout, 1 in N; for a train: slope 1 in N
G = for the tilt: distance between the middles of the rails, 1750 mm; for a turnout: gauge, 1.676 m
d = gap at the thick end of the tongue
c = length of the string, m
T = pull of the locomotive
σ = stress in the rail from the heat, N/mm²
E = stiffness of steel, N/mm²
α = how much steel grows for 1 °C
ΔT = how much warmer the rail is than when it was fixed, °C
A = area of the rail's section

## 13.8&
W = weight of the train

## 13.8@R = W (0.0016
R = resistance of the train, tonnes

## 13.8@curve lead = 2 G N @@ 1 in 8.5, d = 0.12 @@ straight piece = (D @@ without a straight piece
G = gauge: distance between the inner edges of the rails, m
D = distance between the middles of the two tracks, m

## 13.9
TBM = tunnel boring machine

## 13.9%
x = how far the two teams miss each other
L = length that each team drives
δ = error of the direction

## 13.9$@Do the two teams
x = shift in the middle, m
L = way of one team, m
δ = error of the angle

## 13.10
v = speed of the ship, m/s
m = mass of the ship, kg

## 13.10%
F = push of the ship
E = energy of the landing ship
s = way in which the fender gives

## 13.10$@How deep for the ship
E = energy of the ship, J
m = mass of the ship, kg
v = speed of the ship, m/s
F = push on the wall, N
s = way by which the fender gives, m

## 13.11
! m
ART = airport reference temperature
T_a = monthly average of the daily mean temperature
T_m = monthly average of the daily maximum temperature
TOD = take-off distance
D₃₅ = distance until the plane is 35 feet high
LOD = distance until it lifts off
R = radius of the bend of the taxiway
V = speed on the taxiway, km/h
f = grip of the tyres
W = distance from front to main wheels
T = width of the taxiway
S = middle of the main wheels to the edge

## 13.11$
ICAO = International Civil Aviation Organization

## 13.11%
T = standard temperature at that height, °C
h = height above the sea, m

## 13.11$@How long must the runway
T = planning temperature, °C
T₀ = normal temperature at that height, °C
h = height above the sea, m

## 14.1
WBS = work breakdown structure

## 14.1%
n = number of trips
x = distance one way
t = time in a day
v = speed of walking with the barrow

## 14.1$@What does a long way cost
n = number of barrows in a day
x = way from the heap to the mixer, m
v = walking speed, m/h
t = time for walking, h

## 14.2
z = how many spreads (σ) the promised date lies beyond the middle
EF = earliest finish
TF = total float: how long it can slip without delaying the project
FF = free float: how long it can slip without delaying the next activity
IF = independent float
A | B | C | D | E | F = names of the pieces of work
t_e = expected time
t_o = shortest time
t_m = most likely time
t_p = longest time
σ = standard deviation
T_e = expected project time
T_s = target time
Z = how many standard deviations the target is from the expected time
P = probability of finishing in time
i = the circle where an arrow begins
j = the circle where an arrow ends
E_i | E_j = earliest time of a circle
L_i | L_j = latest time of a circle
t = time the work takes
i = the circle where an arrow begins
j = the circle where an arrow ends
E_i | E_j = earliest time of a circle
L_i | L_j = latest time of a circle
S | T | Q | R = names of the jobs; the numbers are their times

## 14.2$
Φ = chance from the table of the bell curve

## 14.2%
t = time of the piece
E_j = earliest time at its end
E_i = earliest time at its beginning
L_i = latest time at its beginning
L_j = latest time at its end

## 14.2&
ES = earliest start
EF = earliest finish
LS = latest start
LF = latest finish
TF = total float
FF = free float
IF = independent float
t = time of the activity

## 14.2$@The network of the hall
ES_next = earliest start of the piece after it, weeks

## 14.3
C_c = cost when crashed
C_n = cost at normal speed
T_n = normal time
T_c = crashed time
A | B | C | D = names of the jobs

## 14.3$
Δt = days saved

## 14.3%
G = money saved
Δt = time saved
I = cost of a day for site, office and hire
s = cost slope: what it costs to save one day

## 14.3$@What does hurrying cost
s = cost slope, rupees for each day saved
I = cost of the site for one day, rupees
G = gain, rupees

## 14.4
P = price
S = what it still brings at the end
n = years
H = power under normal conditions
H₀ = power as measured
p₀ = air pressure at the test, mm of mercury
t₀ = temperature at the test, °C
s = seconds
# 3600 = seconds in an hour
# 60 = minutes in an hour
q = load of one round, m³
t = time of one round, s
E = share of the hour in which it works

## 14.4$
! h

## 14.4%
P = price
S = value at the end
n = years
q = volume moved in one round
t = time of one round, s
E = efficiency

## 14.4&
q = load of one round, m³
t = time of one round, s
E = share of the hour in which it works

## 14.4$@Buy or hire
F = fixed cost of a year, rupees
R = cost of running it for an hour, rupees
D = loss in value each year, rupees
C = price of the machine, rupees

## 14.4$@How much does the bulldozer
Q = output in an hour, m³

## 14.5
! m
d = bar diameter, mm

## 14.5$
! m
V = volume of the wall
L = length of the wall
H = height of the wall
t = thickness of the wall

## 14.5%
w = weight of 1 m of the bar, kg

## 14.6
! a m
EPC = engineering, procurement and construction: one company designs and builds everything
BOT = build, operate, transfer: a company builds it, runs it for some years, then hands it over
PPP = public–private partnership
! A
! B

## 14.6%
C = worth of the whole offer
Q = amount of each item
p = rate of each item

## 14.6&
! A
! B

## 14.6$@Which offer is really
Q = amount of this kind of work, m³
p = price for one m³, rupees
C = price of the whole offer, rupees
! m
! A
! B

## 14.7
c = the number of faults in one piece
p = the share of bad pieces
x̿ = average of all the sample averages
x̄ = average of a sample
R̄ = average range of the samples
A₂ | D₃ | D₄ = constants from a table, for the sample size
p̄ = average share of defective items
n = sample size
c̄ = average number of defects
EOQ = economic order quantity
D = demand per year
S = cost of placing one order
H = cost of keeping one bag for a year
MTBF = mean time between failures
c̄ | ū = average number of faults
N = size of the load
P_a = chance that the load is kept
C_o = cost of one order
C_h = cost of storing one for a year
C_s = cost of missing one for a year
R₁ | R₂ | R₃ = chance that it works
Cp | Cpk = how well the machine fits the limits
L = loss
k = number for the money
y = what you got
m = what you aimed at
c̄ | ū = average number of faults
R₁ | R₂ | R₃ = chance that it works
Cp | Cpk = how well the machine fits the limits
σ = how much the pieces scatter
t = time
e = 2.718
R = range: the largest value minus the smallest; for machines, the chance that it works

## 14.7%
D = need of a year
S = cost of one order
H = cost of storing one piece for a year
n = size of the sample
Q = best amount to order at one time
p = share of bad pieces; for a slow delivery, pieces that come in a day
c = faults on one piece; for a slow delivery, pieces used in a day

## 14.7&
D = demand in a year
S = cost of one order
H = cost of keeping one piece for a year

## 14.7^
R = range: largest minus smallest value of a sample

## 14.7$@How much cement
C = cost of ordering and storing in a year, rupees

## 14.7$@When does the mixer
T = hours that it ran

## 14.8
P = amount today
A = equal amount paid every year
i = interest rate per year
n = number of years
ⁿ = number of years
B/C = benefit–cost ratio
Q = number of pieces
Q₀ = number of pieces at break-even
F₁ | F₂ = fixed cost
C₁ | C₂ = running cost of each piece
q = 1 + i
c = how often interest is added in a year
k = years between two payments
C = price
S = what it still brings at the end
Q = number of pieces
Q₀ = number of pieces at break-even
F₁ | F₂ = fixed cost
C₁ | C₂ = running cost of each piece
V = running gain on each rupee, with P
F = amount in the future; when you look for break-even, the fixed cost
P/V = share of the sales that is left after the running cost

## 14.8$
s = selling price of one piece
c = running cost of one piece

## 14.8%
i = interest for a year
c = how many times a year interest is added
S = value at the end; for pieces: selling price of one
C = price when new; for pieces: running cost of one
F = money later; for pieces: fixed cost
P = money today; P/V is the part of the sales that's left for the fixed cost
CRF = capital recovery factor
SL = straight line
DB = declining balance
SOYD = sum of the years' digits
SFF = sinking fund factor

## 14.8&
D = loss in value each year
D_t = loss in value in the year t
r = share lost each year
t = number of the year
C = price
S = value at the end

## 14.8^
F = amount in the future

## 14.8$@Is it worth it, and from
B = what it brings, in today's money, lakh

## 14.8$@What is it worth today
K = money that must be there on the first day, lakh

## 14.8@P = A/[(1 + i)ᵏ
A = amount paid once every k years

## 14.8@Q₀ = F/(S − C)
F = fixed cost
S = selling price of one piece
C = running cost of one piece

## 14.8@loan of 5 lakh
i = interest rate per month
n = number of months
A = equal amount paid every month

## 14.9
! a

## 14.9%
K = what a way costs more
A = land that's taken
p = price of a hectare
L = extra length
r = price of the road for each km

## 14.9$@Through the field
A = land taken, ha
p = market price of the land, lakh for a hectare
L = extra length of the road, km
r = price of the road, lakh for a kilometre
K = extra cost, lakh

## 14.10
PPE = personal protective equipment

## 14.10$@How safe is the site
H = all hours worked
n = number of accidents
d = days lost
F = accidents for a million hours
S = days lost for a million hours

## 14.11
α = angle of the side of the cone from its middle line
β = angle of the cut from the middle line
e = distance to the point divided by distance to the line
r = radius of the base
R = slanted side of the cone

## 14.11%
h = height of the cone

## 14.11&
! A0

## 14.11$@A roof cone
h = height of the cone, m
φ = angle of the sheet, °

## 14.12
PV = planned value: work that should be done by now
EV = earned value: work actually done
AC = actual cost
SV = schedule variance
CV = cost variance
SPI = schedule performance index: below 1 is late
CPI = cost performance index: below 1 is over budget
EAC = estimate at completion
BAC = budget at completion
A | B = the two sellers

## 15.1$@Is the weak steel
p = chance that it fails in one year
n = number of years
K = cost of a new building, lakh
D = expected damage, lakh
! I

## 15.2
OSI = Open Systems Interconnection, a standard seven-layer model
n = number of computers

## 15.2%
n = number of computers, or of bits

## 15.2$@Cables, addresses
n = number of computers
N = number of cables
M = size of the file, megabytes
v = speed of the line, megabits a second
t = time, s

## 15.3$@A finished card
Z = the aim, lakh homes
N = reached so far, lakh homes
m = months so far
T = months still to go
! PM

## 15.4
y′ = how fast y changes
eˣ = the number e (2.718) to the power x
kL = the rate k times L
dL = a very small change of L
L₀ = the dirt at the beginning
L = the dirt that's still left
λ = eigenvalue
det = determinant
h = width of a strip or step
RK4 = fourth-order Runge–Kutta method
x | y = the variables
e = 2.718, the base of natural logarithms
A | B = tables; with chances, two things that can happen
I = table with ones on the diagonal
det A = determinant of A
P | Q = P( ) is the chance of what stands in the brackets; in P dx + Q dy, two functions of x and y
n | m | p = numbers of rows and columns; p also a chance
u | v = two functions; with a row of points, u counts the steps from x₀
f′ = slope
f″ = slope of the slope
f_xx | f_xy | f_yy = slopes of the slopes in the two directions
r = the first of these three at a flat place; with circles, the distance; with chances, how many; with two lists, how well they go together
s = the second of these three; with Laplace, his new variable
t = the third of these three; otherwise time
C₁ | C₂ = free numbers
F = Laplace picture of f
a₀ | aₙ | bₙ = shares of the cosines and sines
i = the number with i² = −1
z = the third variable; later the complex number x + iy; with the bell, the distance from the mean in spreads
P(A) = chance of A
σ = spread
k₁ | k₂ | k₃ | k₄ = guesses for the change of y
y₀ = first value
y₁ = next value
yₙ = last value
Δ = difference to the next value
ε = allowed error
μ = a given number; with chances, how many in each unit of time
a | b | c | d = given numbers: in a table, its entries; in an integral, the two ends; in an ellipse, half its width and half its height
πab = π times half the width times half the height
Aᵀ | Bᵀ | ᵀ = the table turned over: its rows become columns
f = the function
u′ = slope of u
v′ = slope of v
x′ = slope of x
ˣ | ᵗ | ˢᵗ = x, t, or s times t as a power
λʳ = λ to the power r; here λ is the mean number
θ = angle
iθ = i times the angle
dS = a very small piece of the surface
x₀ = first value of x
x₁ = next value of x
Γ = gamma function
adj | adj A = adjoint, the turned table of cofactors
Σ = sum of
D = short for "take the slope"
M = largest value of the slope named there
U = the upper table
ω = how fast something swings
nPr = number of ordered choices
nCr = number of choices
! = factorial: 5! = 5 × 4 × 3 × 2 × 1
x_u | y_v | x_v | y_u = slopes of x and y in the new variables u and v
σ_x = spread of x
σ_y = spread of y
f_x = slope of f in x
f_y = slope of f in y
u_x = slope of u in x
u_y = slope of u in y
u_t = slope of u in time
x₂ | x₃ | y₂ | y₃ = places of the corners of the triangle
g = a second function
g′ = slope of g
xᵐ = x to the power m
sinᵐθ | cosⁿθ = sine and cosine to the powers m and n
C = a free number
Q_x = how fast Q grows along x (partial derivative)
P_y = how fast P grows along y (partial derivative)
k = a plain number
kA = every entry of A multiplied by k

## 15.4$
Φ = chance from the table of the bell curve
y₀ | y₁ | y₂ = values of the function at the points
x₁ = first value that you find
x₂ = second value that you find
r = how many you take
p = chance of a single one
! C

## 15.4%
M_y = slope of M along y, with x held still
N_x = slope of N along x, with y held still
y_n = last value
q = chance that it doesn't happen
p = chance that it happens
M = largest slope of that order
r = how many times; for the correlation: how well two things go together
h = width of a strip or step
x_n = the guess number n

## 15.4&
Π = multiply all of them
L = Laplace's transform
n = number of the step, or how many there are
s = the new variable of Laplace

## 15.4@1 to 2, 0.001
n = number of steps

## 15.4@Doolittle L
L = the lower table

## 15.4@Poisson: P(r)
λ = average number in that time
r = the number whose chance you want

## 15.4@best line through points
n = number of points
a = where the line starts, at x = 0
b = slope of the line

## 15.4@beta: ∫ @@ ∫ sinᵐθ @@ Γ(n) = ∫ @@ ∫ xⁿ e
m | n = the powers

## 15.4@choose r of n
n = how many there are
r = how many you take

## 15.4@f(x) = a₀/2
n = 1, 2, 3 and so on

## 15.4@mean = Σx/n
n = how many values there are

## 15.4@only from 0 to L
L = length of the piece
n = 1, 2, 3 and so on

## 15.4@u_x = 2 u_t
m = the number you look for

## 15.4@x + y + z = 6 @@ λ = 3, μ = 10
λ = a given number in the last equation
μ = a given number on its right side

## 15.5
x | y = the two speeds
A | B = two workers or two pipes; the days each needs alone
a | b = two changes in per cent
nCr = number of ways to choose r out of n
n = how many there are
r = how many are taken
n! = all whole numbers from 1 to n multiplied
v₁ | v₂ = the two speeds

## 15.5$
a | b = days that each of the two workers needs

## 15.5$@A pole, a platform
L = the way that the nose has to go, m
v = speed, m/s
t = time, s
q = price afterwards, as a part of the old one
q₁ | q₂ | q1 | q2 = the two changes as factors

## 15.5$@Together, and there
T = days together
v = average speed, km/h
v₁ | v₂ | v1 | v2 = the two speeds, km/h

## 15.6
H = hours on the clock
M = minutes on the clock
a | b = two changes in per cent, one after the other
n = a whole number
n! = all whole numbers from 1 to n multiplied
x = the unknown number
LCM = least common multiple

## 15.6$
! He

## 15.6%
r = by how many per cent it got dearer
n = the number

## 15.6$@The bent hands
φ = lead of the short hand, °
θ = angle between the hands, °

## 15.6$@The milkman
C = what he paid, Rs
S = what he gets, Rs
p = profit, as a part of what he paid

## 15.6$@What day was it
d = number of days
w = whole weeks in them
r = days left over

## 15.7
x | y = two speeds
a | b = days each needs alone; in the tables, sides
d = distance
u | v = speeds of the two
L = length of the round track
b = speed of the boat in still water; in figures, a side
r = speed of the river; in figures, radius; in counting, how many are taken
n = how many there are
k = how many of them are tied together
n! = all whole numbers from 1 to n multiplied
R = radius of the big circle
s = half of the way around a triangle
c = third side
h = height
l = length; with a cone, the slanted side
A | B | C = the three runners
LCM = least common multiple
π = 3.1416, circle divided by its width
! PIN PLEADING E I A
! m

## 15.7%
r = radius of the small circle
R = radius of the big circle
a = days of the first person
b = days of the second person

## 15.7$@Late once
v₁ | v₂ | v1 | v2 = the two speeds, km/h
t = difference of the two times, h
d = distance, km

## 15.7$@Three at the bank wall
W = size of the work, stones
s = stones a day of those who work
T = days

## 15.8
n = number of pieces along an edge; in the alphabet, a letter
A | B | C = the groups
AB = those in A and B, whether or not they're in the third
BC = those in B and C, whether or not they're in the third
CA = those in C and A, whether or not they're in the third
ABC = those in all three
! A E J O T Z B Y DIMPLE K P Q

## 15.8%
n = pieces along an edge
A = how many are in the first group
B = how many are in the second group
C = how many are in the third group

## 15.8$@The painted cake
N₃ | N₂ | N₁ | N₀ | N3 | N2 | N1 | N0 = pieces with 3, 2, 1 and no painted sides

## 15.8$@The way home
a = way to the west, m
b = way to the south, m
c = straight way back, m

## 15.8@A 1, E 5
A | B = letters of the alphabet

## 15.9
! I

## 15.10$@Forest and trees
A = area, km²
s = share of the country

## 16.1
K = how many standard deviations (σ) the flood lies above the average
σ = standard deviation of the yearly floods, m³/s
Q = flood, m³/s
f = silt factor
T = return period, years
n = number of years you look at
O₂ = outflow at the end of the step, m³/s
O₁ = outflow at its beginning, m³/s
I₂ = inflow at the end of the step, m³/s
I₁ = inflow at its beginning, m³/s
C₀ | C₁ | C₂ = 0.048, 0.429 and 0.524, from K, x and the step (11.4)
F = safety against sliding

## 16.1$
x = weighting in the flood routing, 0 to 0.5
Δt = time step, h
HFL = highest flood level
F = factor of safety of the levee

## 16.1%
R = risk: chance that it comes at least once
x_T = flood with a return period of T years
x̄ = average of the yearly floods
O₁ = outflow at the start of the step
O₂ = outflow at the end of the step
I₁ = inflow at the start of the step
I₂ = inflow at the end of the step
C₀ | C₁ | C₂ = routing coefficients

## 16.1$@One flood through
Q_m = average of the yearly floods, m³/s
Qm = average of the yearly floods, m³/s
`;
