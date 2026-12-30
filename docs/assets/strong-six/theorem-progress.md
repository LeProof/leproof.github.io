For every integer t>=0, the explicit graph G_t below is finite, simple, connected, cubic, triangle-free and bridgeless, and satisfies

    |V(G_t)|=36+2t,       |E(G_t)|=54+3t,
    chi_s(G_t)=6,         ch_s(G_t)>=7.

Its bad edge lists have exactly six elements, drawn from nine names. Distinct orders give pairwise nonisomorphism. A 28-vertex seed and a five-parameter strengthening are also proved. The argument covers all parameters by induction. This is a complete written solution candidate for the exact root target, without proof authority or proof-assistant certification.

The strongest root-relevant campaign results selected here are root_family version `sha256:9de89b6fd989bd89d7600289b87527d228ef43c3dc985ea9aef0a8ef00e697fc` and restoration_composition version `sha256:e84ee0291a1abd92567c9feed76531a50404b553952a94a53c1a17354d842152`, from source 196, node `sha256:5230b497d998c2f366f36d6d009e6660991e33f130eaa2b19891dcd9820d0388`. Their exact self-contained proof, artifact `sha256:e85b09fb3e8fb9fc55b5d0ec629f59f721b5edc6fc43db8e6ce319d9ccc2ed00`, was retrieved and read with its consequential construction, restoration and counterevidence proofs. Retrieval used the pinned memory input `sha256:c86b505834a36667844b87a33bdd636fec91ba0ba026151003b9bb9a4a517adc`. The four direct prerequisite theorem reports, including source 200, were read as well. Attribution remains with that campaign chain; this consolidation makes no novelty or independent-discovery claim.

The proof below expands every mathematical premise. Petersen counting gives two uncolorable sources; exact restoration turns them into incompatible port filters; their shared edge gives an intrinsic bad-list core. An actual strong-six cubic closure gives a seed. Protected splicing preserves its two lower bounds and ordinary coloring while growing it. The ordinary-color theorem is separately complete even independently of the list argument. Source 200 concerns a different mixed-list cap problem and changes no premise of this chain; the exact distinction is proved after the construction.

**The explicit theorem and conventions.** All graphs are finite, undirected and simple. Parameters in the following statement are arbitrary nonnegative integers. A two-digit expression such as 12 in a Petersen edge table means the edge 1-2; hyphens are used whenever a vertex label can have two digits. Ordinary colors and the displayed bad lists are separate data.

For every choice of five nonnegative integers a,b,c,d,e, the deterministic graph F(a,b,c,d,e) defined below is finite, simple, connected, cubic and bridgeless, with

    |V(F)| = 28 + 4a + 10b + 8c + 12d + 14e,
    |E(F)| = 42 + 6a + 15b + 12c + 18d + 21e,
    chi_s(F) = 6,                  ch_s(F) >= 7.

If a=0, it is triangle-free. The old three-parameter construction is the subfamily d=e=0. For an explicit single infinite parameter, write t=4q+r, where q>=0 and 0<=r<4, and define

    G_t = F(0, [r=1], q+[r=0], [r=2], [r=3])   (t>=0).

Here [condition] is 1 when true and 0 otherwise. Then |V(G_t)|=36+2t and |E(G_t)|=54+3t. These distinct orders prove pairwise nonisomorphism, and every G_t is connected, cubic, triangle-free and bridgeless with the two required coloring bounds. The 28-vertex seed itself also has all these properties.

Distinct edges conflict when they share an endpoint or an edge joins an endpoint of one to an endpoint of the other. Equivalently their line-graph distance is at most two. Every conflict is measured in the graph actually being colored. A strong coloring separates conflicting edges; a strong list coloring additionally chooses each color from that edge's list. Ordinary colors need not belong to the bad lists. A color class is an induced matching precisely when its edges have disjoint endpoints and the graph induced by those endpoints contains exactly those edges.

**Restoration at exactly the lost conflicts.** Let F be any finite simple graph with finite edge lists L, let uv be an edge, and let r be an integer with r>=1. Write A=L(uv), assume |A|=2r+2, and put H=F-uv. Let

    D = {{f,g} subset E(H): f,g conflict in F and do not conflict in H},
    Z = union over {f,g} in D of (L(f) intersection L(g)).

Assume Z is contained in A; the empty union is empty. There is no restriction on original degrees or on other list sizes or color names. Replace uv by fresh K_(2,r), with sides {p,q} and {s_1,...,s_r}, attachments up,vq, and a pendant edge at each terminal in any nonempty subset of {s_1,...,s_r}. The pendant leaf endpoints are fresh and distinct. Every new edge receives list A; retained original lists are unchanged.

In every strong list coloring of this replacement the attachments share a color y, all appended ports share a different color x, and x,y belong to A. If x is outside Z, restoring uv with color y and retaining all old colors gives a strong L-coloring of F. Consequently, when F has no strong L-coloring, every replacement coloring forces its ports into Z. This is a necessary restriction on existing colorings, not an assertion that the replacement is colorable.

To prove it, the 2r biclique edges pairwise conflict: disjoint p-s_i and q-s_j have a joining biclique edge. Each attachment and each port conflicts with every biclique edge. Those 2r edges therefore consume 2r distinct A-colors, leaving two for attachments and ports. A port conflicts with both attachments. Since a port exists, both attachments use one remaining color y and all ports use the other x. This argument works for one port at any terminal, including r=1. Let B_p,B_q be the disjoint r-element sets of biclique colors at p,q. Then

    A = {x} disjoint-union {y} disjoint-union B_p disjoint-union B_q.

Every retained edge at u avoids {y} union B_p, and every retained edge at v avoids {y} union B_q. Thus the only possible common color *in A* on an opposite-end pair is x.

Every retained edge conflicting with the restored uv already avoids y. An incident edge conflicts with the corresponding attachment; otherwise a retained edge incident with u or v witnesses its conflict both with uv and with that attachment. All old H conflicts remain satisfied. A newly restored conflict between retained edges must use uv as its middle edge, so its two members are incident with opposite endpoints u,v. Precisely those opposite-end pairs not already conflicting in H constitute D. Explicitly, D consists of unordered pairs {f,g} with u in f, v in g, f,g in E(H), and no conflict between f,g in H. This excludes pairs already joined by a common third vertex or another retained middle edge. The replacement itself creates no new conflict between retained original edges: every new edge has at most one original endpoint, so cannot join two retained disjoint edges. If a pair in D had common color z, list membership would give z in Z subset A; the endpoint exclusions would then force z=x, contrary to x outside Z. This separates every new retained pair as well as every conflict of the restored edge, proving the lemma.

For composition take two disjoint uncolorable listed sources F_i with distinguished lists A_i of sizes 2r_i+2 and corresponding Z_i subset A_i. Install their bicliques and attachments, and join one chosen terminal of each by an edge with nonempty list Q subset A_1 intersection A_2. All other new edges on side i have list A_i. If Q intersection Z_1 intersection Z_2 is empty, the joined graph is uncolorable. Restrict a supposed coloring to side i and the joining edge, keeping its far endpoint as a leaf and enlarging its list to A_i. The lemma puts its unchanged color in Z_i, for both i, contradicting the condition on Q. Every conflict used in either restriction has its witness inside the joined graph.

For connected cubic sources whose original lists all have six elements, r_1=r_2=2 and common six-set A_1=A_2=Q, each replaced side is cubic except at two degree-two terminals. Joining one pair and then the unused pair makes a connected simple cubic graph with bad six-lists when Z_1,Z_2 are disjoint. Ordinary six-colorability is a separate obligation; the concrete application supplies it next.

**Exact Petersen sources.** Put

    U={0,1,2,3,4,5,6,7,8},
    A={0,1,3,4,6,7}, B={0,2,3,5,6,8}, C={1,2,4,5,7,8}.

The three lists have six elements, union U and empty triple intersection. Also

    X=A intersection B={0,3,6}, Y=A intersection C={1,4,7}, X intersection Y=empty.

Use Petersen vertices 0,...,9 with outer cycle 0-1-2-3-4-0, spokes i-(i+5), and inner cycle 5-7-9-6-8-5. Its edges partition into

    I0={01,38,79}, I1={04,27,68}, I2={05,23,69},
    I3={12,49,58}, I4={16,34,57}.

These five parts have no internal conflicts and complete conflicts between distinct parts. Here is a proof of that finite identity, avoiding an assumed computer result. Identify vertices 0,...,9 respectively with the two-subsets

    34, 12, 04, 13, 02, 01, 03, 23, 24, 14

of {0,1,2,3,4}. Petersen adjacency is exactly disjointness: each displayed edge has disjoint subsets and each two-subset has exactly three disjoint neighbors. An edge omits exactly one ground element, its part index in the displayed partition. Distinct partitions of the same four-set into two pairs have four different endpoints and all cross intersections nonempty, so their edges do not conflict. Conversely, if edges {S,T} and {R,W} do not conflict, their endpoints are distinct, S and T are disjoint, R and W are disjoint, and all four cross intersections are nonempty. Each of R,W must contain one element of S and one of T. Hence R union W=S union T, so the omitted labels agree. This proves the claimed conflict graph K_(3,3,3,3,3).

Assigning one A-list, one B-list and one C-list within each part is uncolorable. Each part requires at least two distinct colors because its lists have empty intersection, and colors cannot be reused in different parts. Ten distinct colors would be required from U, which has only nine.

Delete 01 and use exactly these placements (two-digit notation denotes an edge here):

| Edge |04|05|12|16|23|27|34|38|49|57|58|68|69|79|
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| P_B |B|B|A|A|A|A|B|B|B|C|C|C|C|C|
| P_C |C|C|A|A|A|A|B|B|B|C|C|B|B|C|

Restoring 01 with list A gives the three list types once each in every Ij in both placements. At vertex 0 both retained lists are T, with T=B or C; at vertex 1 both are A. The exact retained-pair conflicts lost by deleting 01 are

    {04,05} x {12,16}.

Thus their common-list union is Z=A intersection T, contained in A. These are the only possible new opposite-end pairs, and none already conflicts in P-01. The restored edge itself conflicts with precisely 04,05,12,16,23,27,34,49,57,58,68,69; the other two retained edges 38,79 share its part. The restoration lemma covers both types of constraints. There are 74 conflicts in P-01, then twelve restored-edge conflicts and four restored retained-pair conflicts, totaling 90.

**The intrinsic bad core and an actual cubic closure.** For T=B,C add vertices 10,11,12,13 to P_T, attachments 0-10,1-11 and cycle edges

    10-12, 10-13, 11-12, 11-13,

all six new edges with list A. Call this connected 20-edge, 14-vertex graph W_T. Only vertices 12,13 have degree two; all others are cubic. By restoration a single appended list-A port at either terminal has color in A intersection T in every coloring.

Take W_B on 0,...,13 and W_C shifted by 14, and add shared list-A edge 13-26. Call the resulting graph K. It is connected and simple, with 28 vertices, 41 edges, and just two degree-two vertices 12,27. Restriction of a hypothetical list coloring to the first W and the shared edge, keeping its far endpoint as a leaf, forces that color into X. The analogous restriction to the second W forces the same color into Y. The first application is at local terminal 13 and the second at terminal 12; both were explicitly proved. As X and Y are disjoint, K has no coloring from its displayed six-lists. All witnesses to conflicts used in this argument lie inside K. No ambient closing edge is involved.

The following six K edges pairwise conflict:

    0-10, 10-12, 10-13, 11-12, 11-13, 13-26.                 (1)

The four cycle edges form a conflict clique. Each of the other two conflicts with all four, and 0-10 conflicts with 13-26 through 10-13. This gives a permanent intrinsic ordinary lower bound six.

Set F0=K+(12-27), giving that closing edge list A. The two deficient vertices are distinct and nonadjacent; thus F0 is simple, connected and cubic. Its bad lists persist by restriction to K. For an actual ordinary coloring use colors {0,1,2,3,4,5}: color each retained Petersen edge in Ij by j; in each W give both attachments color 0 and its four cycle edges, in the order above, colors (3,4,1,2); give both inter-copy edges 13-26,12-27 color 5.

The Petersen internal colors are strong by the partition. At attachment 0-10 the other incident pairs are {1,2} and {3,4}; at 1-11 they are {3,4} and {1,2}. Each new retained-pair conflict across an attachment therefore has different colors. Every Petersen edge conflicting with an attachment avoids 0, as does every router edge. The router's four colors are distinct. The terminal pairs at 12,13 are {1,3},{2,4}; each inter-copy edge joins opposite pairs, separating all new retained-pair conflicts. Its color 5 is absent from all its internal conflicts. The two color-5 edges have disjoint endpoints and no joining edge between those endpoint sets. These cases exhaust introduced conflicts, proving a strong six-coloring. Clique (1) proves chi_s(F0)=6.

For bridgelessness, these cycles cover every P-01 edge in each copy:

    5-7-9-6-8-5, 0-4-3-8-5-0,
    1-2-7-9-6-1, 2-3-4-9-7-2.

Router edges lie on their four-cycle; both attachments lie on 0-4-3-2-1-11-12-10-0 (translated by 14 in the other copy). Both inter-copy edges lie on 13-10-12-27-24-26-13. Thus every edge is on a cycle, so none is a bridge. Petersen fragments and routers are triangle-free. Across each boundary of the pieces just used there are two joining edges with four distinct endpoints; a triangle crossing that boundary would need both disjoint joining edges, which cannot fit in a triangle. Thus F0 is triangle-free.

**Protected splicing.** More generally let d0>=2 and k>=2d0-1. Take disjoint simple d0-regular graphs H1,H2 with strong colorings in a common k-color palette, cut edges uv and xy, and replace them by ux,vy. Permuting H2's palette makes a strong k-coloring of this splice while preserving every retained H1 color.

Indeed let gamma be the uv color and S_u,S_v its other endpoint color sets. These are disjoint (d0-1)-sets avoiding gamma, since all 2d0-1 edges incident with uv pairwise conflict. The fresh cut and endpoint sets have the same sizes and disjointness. Map the fresh cut color to gamma, the x-end set to S_v and the y-end set to S_u, extending to a palette bijection on unused colors. Color both connectors gamma. A connector's retained-edge conflicts were conflicts of the former cut edge. A new retained-pair conflict across ux has colors in S_u,S_v; across vy their roles reverse. There are no new same-piece retained-pair conflicts because connectors join different pieces. The connectors do not conflict: they are disjoint, uv and xy were removed, and there are no other cross edges. This proves the coloring, simplicity and regularity assertions.

If H1,H2 are connected and bridgeless, both cut graphs are connected, so the splice is connected. Deleting either connector leaves the other joining them. For a retained edge f in H1, H1-f is connected; deleting uv from it leaves either one component or two with u,v in opposite components. The connected H2-xy and both connectors join those sides. Thus deleting f leaves the splice connected, and the H2 case is identical. The splice is bridgeless. If both inputs are triangle-free, any new triangle would cross pieces and require both disjoint connectors, impossible.

If a listed original-edge subgraph K of H1 has intrinsic bad lists and uv is outside E(K), every K edge and every K middle-edge conflict witness survives. Its bad lists persist under any extension of lists to new edges, and its intrinsic clique persists. Cut endpoints may belong to V(K). This is the exact protection condition. The first cut 12-27 has both endpoints in K but is outside E(K); it removes four extra ambient conflicts between K edges while retaining all 232 intrinsic K conflicts. The proof does not require persistence of those extra completed-seed conflicts.

**Padding templates.** The familiar pieces are K4, the binary cube Q3, and Petersen. K4 has six distinct colors (5,1,3,2,4,0) on (01,02,03,12,13,23), is connected and bridgeless. Petersen has its five Ij colors; it is connected and bridgeless (the previous cycle cover, plus the outer cycle covering 01) and triangle-free. Cube vertices are binary vectors 0,...,7 with one-bit-difference edges, and its six induced matching classes are

    {01,67}, {23,45}, {02,57}, {04,37}, {13,46}, {15,26}.

Each pairs antipodal edges: their cross-endpoint Hamming distances are two or three. Thus assigning one color to each class is strong. The cube is connected, cubic, bipartite and every edge lies on a square, so it is triangle-free and bridgeless.

Here are two further pieces H12,H14. The table gives all neighbors of each vertex in the left side; there are no other edges. The right sides are respectively {6,...,11} and {7,...,13}.

| Left vertex | Neighbors in H12 | Neighbors in H14 |
|---|---|---|
|0|6,7,8|7,8,9|
|1|6,7,9|7,8,10|
|2|6,9,10|7,11,13|
|3|7,10,11|8,12,13|
|4|8,9,11|9,10,11|
|5|8,10,11|9,11,12|
|6|not in the left side|10,12,13|

Each right vertex appears exactly three times, so both graphs are simple cubic bipartite. They are connected: in H12 all left vertices are connected to 0 through its neighbors 6,7,8; in H14 vertices 1,2 connect through 7, vertex 3 through 8, vertices 4,5 through 9, and vertex 6 through 10 and vertex 1. All right vertices are neighbors of these left vertices. Connected regular bipartite graphs of degree at least two have no bridge: a component on deleting a supposed bridge, with left/right sizes l,r, would satisfy degree-balance d0(l-r)=1 or -1, impossible for d0>=2. Thus both pieces are bridgeless, and bipartiteness gives triangle-freeness.

Their ordinary color classes are completely specified here; hyphens separate endpoints even when a label has two digits.

| Color | H12 class | H14 class |
|---|---|---|
|0|0-6, 4-9, 5-10|0-7, 5-11, 6-13|
|1|1-6, 4-8, 3-10|1-7, 4-11, 3-13|
|2|2-6, 3-7, 5-8|2-7, 3-8, 5-9, 6-10|
|3|0-7, 2-9, 5-11|0-8, 4-10, 5-12, 2-13|
|4|0-8, 1-9, 3-11|0-9, 1-10, 2-11, 3-12|
|5|1-7, 2-10, 4-11|1-8, 4-9, 6-12|

These classes partition the edges in the neighbor table. Each has distinct left endpoints and distinct right endpoints; substituting those endpoint sets into the neighbor table leaves precisely the listed matching edges. That verifies the induced-matching property for each of the twelve classes and proves both strong six-colorings. For example H14's color-2 endpoints are left {2,3,5,6}, right {7,8,9,10}; the only edges between those sets in the table are 2-7,3-8,5-9,6-10. H12's color-0 endpoints are left {0,4,5}, right {6,9,10}, with just 0-6,4-9,5-10 between them. The other rows are checked by the same explicit table criterion, not a solver assertion. The submitted checker verifies each induced subgraph directly as well as independently checking all line-graph conflicts.

Designated cuts and next spare edges are:

| Piece | Cut xy | Next spare | Vertices | Edges |
|---|---|---|---:|---:|
|K4|0-1|0-2|4|6|
|Q3|0-1|0-2|8|12|
|H12|0-6|0-7|12|18|
|H14|0-7|0-8|14|21|
|Petersen|0-1|0-4|10|15|

Each next spare is present and different from its cut. For determinism, start from F0 and spare 12-27; insert a K4 copies, c cubes, d H12 copies, e H14 copies, and b Petersen copies, in that order. Labels are consecutive fresh integers starting at the current order. Sort the old spare as u<v and use the oriented fresh cut x<y from the table. Send the fresh cut color to the old cut color, the sorted fresh x-end pair to the sorted old v-end pair, and the sorted fresh y-end pair to the sorted old u-end pair; send the unique remaining sixth color to the remaining image. Delete both cuts and add u-x,v-y, with shifted fresh labels and the old cut color. Keep all retained ordinary colors, retain all original K lists, and put list A on every new edge and connector. The next spare is the shifted table entry. These rules specify all vertices, edges, lists and ordinary colors with no search or choice left open.

Every cut is outside E(K), initially by the definition of F0 and thereafter because the spare belongs to the latest fresh piece. Apply protected splicing inductively. Simplicity, cubicity, connectedness, bridgelessness and the ordinary upper bound six hold for all five parameter values. If a=0 every input is triangle-free, so the entire output is triangle-free. The protected intrinsic clique gives the ordinary lower bound six; the protected intrinsic bad lists give ch_s>=7. An insertion replaces two cut edges by two connectors, so it adds exactly the full order and size of its fresh piece. This proves the displayed formulas and the full five-parameter theorem.

For every even N>=36 write N=36+8q+2r with q>=0 and 0<=r<4. First select one of Q3,P,H12,H14 of order 8+2r, and add q further cubes. Equivalently use the parameter formula for G_t in the opening with t=(N-36)/2; the fixed insertion order is immaterial to counts and the invariant. This yields order N. The proof covers arbitrary q, so it is not extrapolation from the checked orders. The twelve- and fourteen-vertex pieces fill the residue classes that are missing if only cubes and Petersen pieces are used at small orders.

**Complete ordinary partial theorem.** Discard every list label and every noncolorability argument. The explicit F0 coloring, its intrinsic six-clique (1), the cycle cover, the protected splice and the five ordinary padding templates prove, for every a,b,c,d,e>=0, that the unlisted F is connected simple bridgeless cubic of the stated order and has ordinary strong index exactly six, with triangle-freeness when a=0. Thus the same order-36+2t family is an unconditional ordinary-six theorem even independently of the list obstruction. Its proof is exactly the ordinary-color and splice paragraphs above and uses no Petersen list counting or restoration. Adding the separately proved intrinsic lists completes the root statement; no missing mathematical step is identified in either conclusion.

**Counterevidence and the hypotheses it requires.** The exact lost-pair condition has mathematical content. Let F be the path u'-u-v-v', put A={0,...,5} on uv and singleton list {6} on each outer edge. The outer edges conflict through uv, so the source is uncolorable. After the r=2 replacement color p-s1,p-s2,q-s1,q-s2 by 0,1,2,3, both attachments by 4, and the sole port by 5. Keep color 6 on both original outer edges. This is a strong replacement coloring, and its port color lies outside Z={6}; restoring uv still leaves a monochromatic lost pair. Here Z is not contained in A. This explicitly refutes dropping the containment hypothesis from the universal restoration implication. No such false premise enters the root proof: its exact Z values are X and Y, both contained in A.

The condition is nevertheless broader than containment of the intersection of all endpoint-list unions. On E(F)={uv,uw,us,vw,vt}, give uv list A={0,...,5}, uw and vw list {0,1,2,3,6,7}, us list {0,1,2,3,4,8}, and vt list {0,1,2,3,4,9}. All lists have size six. Only {us,vt} loses its conflict on deleting uv, so Z={0,1,2,3,4} is contained in A. The private names 6,7 occur in both endpoint-list unions, on a pair already conflicting in F-uv. With the gadget coloring just displayed and retained colors (uw,us,vw,vt)=(6,2,7,0), the replacement is strongly colored and restoration uv=4 works. Thus allowing private overlaps only on already constrained pairs is a genuine extension of the older endpoint-containment lemma. The single-port theorem also holds at either opposite terminal, explicitly repairing the indexing omission in an older extraction proof whose second application used local terminal12 after stating only terminal13.

Unrestricted completion of any strong-six-colorable subcubic graph to a strong-six-colorable cubic graph is false, even with recoloring. A decisive counterexample H_* has vertices0,...,10 and edges in this order:

    04,07,09,15,17,1-10,26,27,28,36,39,3-10,48,49,58,5-10.

It is simple connected subcubic, with degree two only at6. An ordinary strong six-coloring is

    0,3,1,0,4,1,0,2,1,4,5,3,4,2,5,2.

For every such coloring, normalize the six-clique about triangle0-4-9 as

    04=0, 09=1, 49=2, 07=3, 48=4, 39=5.

Conflicts then give 27 in {2,5} and28 in {1,5}. The six-clique {15,1-10,5-10,17,58,3-10} must use5. Its three edges at10 all conflict with39, so at least one of15,17,58 has color5. Edges27 and28 conflict with all three, giving27=2 and28=1. Edge26 conflicts with27,28,07,48,39, forcing26=0. Each of36,3-10 conflicts with09,49,39,26, and they meet at3, so together they use3,4. Thus {26,36,27,28,39,3-10}, all incident to6 or its neighbors, use all six colors. Any added edge at6 conflicts with these six edges. No cubic supergraph can therefore have a strong six-coloring restricting to H_*. Our construction uses the particular actual closure F0 and its coloring; it does not use the refuted unrestricted completion assertion. The written argument is corroborated by exhaustive normalization in check-proof-tables.py, which finds the two possible normalized colorings and saturation in both.

Earlier standard-Petersen interface exclusions keep lists fixed by outer/spoke/inner edge type. Their lists on04 and05 differ; our two boundary lists there are equal. An injective renaming cannot change equality of lists, so those hypotheses do not apply. The exact standard-interface proof also rules out networks with free junctions and direct standard P-01 attachments, whereas here the original endpoints enter one channel of a fresh four-cycle and the shared edge enters the opposite channel. The arbitrary-connector rainbow-sheet theorem concerns a ring of P-01 sheets connected directly at the old cut endpoints; it does not cover the coupled two-channel router. These valid negative results retain their scopes. Their earlier introductory statements that no seed was available are historical: the original32vertex construction and later28vertex closure supply it. No vote among reviews or mere choice of a newer source resolves these distinctions; the graph, list equalities and lost-conflict calculation do.

The 41 positive single-original-edge deletion witnesses in construction-data.json were also replayed. They prove fixed-list original-edge criticality of K, with conflicts recomputed after deleting the original edge. Twenty-six witnesses use a retained equality whose old conflict disappeared on deletion. They establish neither vertex-criticality of L(K)^2 nor universal six-choosability of proper subgraphs. This is supplementary data, and is not used to infer the bad-list core.

**What checked source 200 changes.** The exact report is bound input `sha256:b024291124529f5fb8f8375eb32d3bd5c78139789b0001cfae048a685171605d`, from node `sha256:d4431ad06c6caa4264f1956897c71154119e1e6d42f0f177f0f3bbf3f0cc23ca`. Its standalone exclusion version is `sha256:f902889c236cc5efe30b013422aace24a9c9b8da9409c1b52a522a01f90998c3`; its static actual-terminal construction version is `sha256:f9824b1ec2898b95531384f2bcbd94dbeb8907ee6ffbe28ad6d5aa5af3c0b852`. These scoped results concern the sixteen-vertex graph J obtained by subdividing Petersen edge 01 with vertex 10, adding 10-11, squaring the line graph and deleting only the vertex representing 10-11. In order, its vertices are

    04,05,0-10,12,16,1-10,23,27,34,38,49,57,58,68,69,79.

Its 91 conflict edges are retained from that augmented graph. Original lists have sizes five on the first six vertices and six on the other ten. The selected branch additionally has a thirteen-name palette A disjoint-union B, |A|=6, |B|=7, a ten-vertex union W=N(A) with the same original six-row complement U, pair cooccurrence, proper-family surplus four, smaller-family surplus five and selected supports containing no independent triple. Under exactly these hypotheses it reports 406 retained fixed-union exclusions closing twelve selected-six anchors, with 160 selected-six anchors left. Seven companion min-support-seven profiles were expressly kept separate. Its static actual-U three/four-root construction supplies necessary colorability tests while allowing repetitions on U.

These hypotheses differ in graph, row sizes and palette from the intrinsic 41-edge K with six-element lists from nine names. No reduction from the cap branch to K is a premise of our proof. Source 200 therefore neither contradicts K's list obstruction nor leaves a root obligation for this construction. Its remaining anchors remain undecided, and its reported large archived refutations were not replayed here. None is a premise. The smaller ordinary terminal examples in its supplied package do not by themselves establish all 406 exclusions, and their count is not used here. Repeating the selected-support search or an unchanged missing-byte activation would not strengthen this root theorem.

The historical source-8 conditional core theorem now has the explicit K and actual closure required by its hypotheses. Source 16's older 32-vertex D+nK construction remains valid. Source 24's direct 28-vertex closure is a strengthening. The newer positive padding tables give triangle-free witnesses at every even order at least 36. Historical reports saying no protected seed was known concern the earlier investigation status; their valid restricted colorability theorems retain their stated scopes. No proof is selected by majority vote or recency.

**Dependencies, exact versions and review reuse.** The logical chain of the submitted theorem is

    Petersen/Kneser identity -> nine-name counting obstruction
    counting + PB/PC table -> two uncolorable sources
    exact-loss restoration + sources -> incompatible port restrictions
    restrictions -> intrinsic bad K
    explicit ordinary closure + intrinsic clique -> exact strong index six
    cycle cover -> bridgeless seed
    protected splice + finite padding tables -> all parameters and orders.

All arrows have their full proofs in this file. In particular the four retained-pair conflicts lost at 01, every conflict of restored 01, the single-port argument at either terminal, and the four nonintrinsic closing-edge conflicts are accounted for explicitly. There is no unexpanded finite refutation premise. The ordinary partial theorem uses only the explicit ordinary closure, intrinsic clique, cycle cover, splice proof and positive padding tables.

The exact strongest versions selected from memory are given in the opening. Their mathematical premises are expanded locally here, rather than used as black boxes. The following are the consequential dependencies and counterevidence whose exact proofs were retrieved and read; their identities are memory artifact identities, not extra input bindings.

| Role | Exact claim version | Exact proof artifact read |
|---|---|---|
| Original router construction | sha256:8e23b03be62b3d0ce386f12a2ca4200f731da1cae4b28243a8a12c003980c475 | sha256:125654b823928d37ded31adecb601c64c1057cf14ee898b52c911f24fe8b4447 |
| Intrinsic 41-edge extraction assessment | sha256:b08200b5e24d44c4c734b2ef6734846ccf726390e9679e5dd64219d83cb7070f | sha256:5fd5e1b45140251fc844dbf2b4f5e0c1d8b8e38e0ddd467fcdad9739c0d92a64 |
| Actual 28-vertex closure assessment | sha256:212e141433012d2ea468a217b3bbc630e6fe5dea430e78ba2cef1bb7d0af9b09 | sha256:c03a0723d30ca78565c60cc3f292c293c7def1430f991459c225d510e4622a20 |
| Exact-loss hypothesis assessment | sha256:4d0fd1281589aac265b1b09ab92b8d821cec5f20653349207bc570dfa440ef86 | sha256:121a481df4abcae6184e397d13153a1a1541968eaf29bbe025a74d663e653835 |
| Unrestricted cubic-completion refutation | sha256:7159f4f49675515dc72aabb2be0b7f2062d246d7de4e5809e907386f23a8a4ff | sha256:573565ad639a5ccd19cdbedd6875f9e85b3362017e2784f83fc989249c71d8b1 |
| Fixed standard-Petersen interface | sha256:72532858391c77df8dd952e732be949c2f3ecdfb64203aec67d4653f4a57c150 | sha256:d61f6ae7897de7d062af3465dc5988d3bac4c734801ac17589239c2756320548 |
| Direct-sheet rainbow obstruction to that approach | sha256:72275c3c88bdbaffa3be331be5bbf568771d29ec605c70ce271f62e89ab95359 | sha256:d6f15e17bd519931239abc01254b2354cb728b946462819156e0a25d762fadca |

Unchanged scoped assessments are reused as research evidence, not as certification. Their historical conclusions that a seed was still missing do not apply after the explicit construction. The new theorem proof does not use a false unrestricted completion assertion, fixed-standard list placement, or a colorability/noncolorability inference from a stopped solver. The notebook gives depends_on=[] for the two focus claims because all mathematical premises are expanded locally; that is a self-containedness assertion, not a claim of independent discovery. No version is superseded merely because this report republishes its conclusion.

**Fresh reproduction and evidence scope.** The constructor, checkers, padding tables and seed data are republished byte-for-byte from source 196. All required root evidence fits in ordinary declared outputs; no large archive or missing witness transport is needed. Use Python 3 with its standard library, without optimization, from the workspace root:

```sh
PYTHONDONTWRITEBYTECODE=1 python3 outputs/family-construction.py --trianglefree-order 40 --instance tmp/replayed40.json
PYTHONDONTWRITEBYTECODE=1 python3 outputs/check-family.py --instance outputs/instance36.json --suite --results tmp/replayed-family.json
PYTHONDONTWRITEBYTECODE=1 python3 outputs/check-proof-tables.py --output tmp/replayed-tables.json
PYTHONDONTWRITEBYTECODE=1 python3 outputs/check-padding-states.py --output tmp/replayed-padding.json
PYTHONDONTWRITEBYTECODE=1 python3 outputs/lost-conflict-audit.py --output tmp/replayed-restoration.json
```

The constructor determines all edges, lists, ordinary colors, cuts and palette permutations. The independent family checker imports no constructor functions: it builds two line-graph BFS layers, whereas the constructor uses common or adjacent endpoints. It tests bridges by deleting original edges. The table checker independently rebuilds the two-subset Petersen identity, cycle cover, intrinsic clique, first-splice protection and all normalized recolorings of the unrestricted-completion counterexample. The padding checker exercises the actual designated-cut implementation on every normalized cubic six-palette boundary state for H12 and H14. The restoration audit checks its exact lost-pair characterization and private-name examples.

All four fresh check commands passed on the submitted bytes. The family suite verifies the 28-vertex seed, supplied 36-vertex member, 72 generated examples including every even triangle-free order 36,...,100, 720 single-port patterns at either terminal, every H12/H14 induced-matching class and all 41 fixed-list edge-deletion witnesses. The table check verifies all 232 intrinsic K conflicts persist even when four extra ambient closing-edge conflicts disappear. The padding test passes 360 normalized boundary states. Restoration checks 5,325 small graph/distinguished-edge cases, 49 larger double stars, 120 biclique/port configurations for r=1,...,6 and 65,536 endpoint-list pairs. Fresh full results are in verification-results.json. These are bounded corroborations of tables and implementation; the counting, restoration and induction proofs establish noncolorability and the universal conclusions.

The notebook has at most two focus claims: the root family and the reusable exact-loss restoration/composition theorem. Their depends_on=[] annotations mean all premises are expanded in this report, apart from standard elementary graph facts proved or directly stated here. They assert self-containment, not independent discovery. The ordinary partial theorem is also complete and has no black-box campaign premise. Previous assessment versions are identified above as reusable research evidence, never as certification. No obsolete proof is silently repaired by superseding its premise.

**Limitations and focused follow-up.** No remaining mathematical root gap is identified. The ordinary-index-six theorem remains independently complete above. Exact list index seven would require a universal seven-list upper bound, outside the requested lower bound. Minimum order, unconstructed orders 30 and 34, planarity, bipartiteness and higher edge connectivity remain optional strengthening questions. The natural splices have two-edge cuts. None is needed for the exact root statement, so no duplicate search or review successor is requested.

A bounded current primary-source check is recorded in literature-note.md. It confirms the published cubic wording of Problem 6.3, distinguishes related square/list constructions and records the official revision histories. No later exact-target resolution or correction was located in the queries used. Search silence is neither a novelty proof nor a definitive open-status claim. No external literature theorem is an unproved premise of the construction.

The first observed action clock was 2026-10-28T02:33:01Z; the bound activation notice was 02:32:51Z. The original allowance is 5,396.484 seconds, including 900 seconds reserved for reporting. Conservative local cutoffs were set at 03:45:00Z for research and 04:00:00Z for completion, within both the node allowance and campaign cutoffs. Startup inspected work/, tmp/ and outputs/. Restored selected-six work belongs to source 200; its historical timing was replaced for this action. A content-only packet and readable report draft were emitted early and updated with work/progress.md. No long solver, delegated agent or model subprocess was launched.
