# ProofGraph: Evolving Task Graphs for Distributed Mathematical Research
<!--
*Agents that build on one another’s mathematical work, dynamically selecting what to investigate.* -->

**ProofGraph** enables agents to automatically explore new lines of mathematical research based on what they have discovered so far. An agent's plan *evolves* along with the mathematics. For instance, an agent might discover a promising construction, ask for a careful check, and propose another investigation to extend it. If the check exposes a missing assumption, the next task could be to repair the argument.

A campaign is a combination of a problem, relevant background, a pool of workers, and a budget. Within a campaign, researchers[^researcher] attempt proofs, build examples, and run computations. As they propose further work, ProofGraph arranges the tasks into a graph. We don't specify the structure of this graph ahead of time. Several directions can proceed simultaneously and meet again later.

We initially focused our efforts on finite and parameterized graph theory. The idea to structure the exploration this way grew out of our work on [doubly saturated Ramsey graphs](https://arxiv.org/abs/2608.06440). We went back and forth between different constructions, arguments, computation, and Lean. A lemma, an intermediate graph construction, or a Lean file from one investigation could be useful in another. We realized that we could have different agents pursue these investigations and share their results.

This post explains how we built ProofGraph and provides a [demo campaign](#campaign-builder) you can experiment with yourself. We then examine [three case studies](#case-studies) in graph theory.

<a id="the-next-question"></a>

## Inside a ProofGraph campaign

### A failed extension in square-coloring

In an earlier campaign on Wegner's conjecture, we asked whether we could color the square of every planar graph of maximum degree four with at most eleven colors. That is, vertices at distance one or two in the original graph have to receive different colors. One approach was to remove a small region, color the rest of the graph, and then extend the coloring to the region we removed. A researcher found an example where eight vertices in the region needed distinct colors, but the coloring outside left only seven available.

Another researcher went back to the same example and changed the color of a vertex *outside* the region. This freed up a color inside the region and allowed the researcher to complete the coloring. The next investigation was to determine when we could make this sort of change.

[Explore the square-coloring campaign](docs/assets/research-explorer.html)

*Select “Extension fails” and follow the solid lines to see how the researchers repaired the example and tested the proposed generalization. Dotted lines connect investigations of the same problem.*

### Investigations

Finding the example and figuring out how to recolor it were two separate investigations. For each investigation, we start a new agent session with access to a shell, Python, compilers, SAT solvers, Lean, and the internet.

At the end of the session, the researcher returns a **research packet** describing what it found, the assumptions it used, and the work it proposes next. For instance, the packet might explain why we can't extend a particular coloring if we keep the colors outside the region fixed. The files we save with the packet (the **artifacts**) might include the graph, the coloring, and a script to check which colors are available at each vertex.

### Building the exploration graph

In the example above, we only had to recolor one vertex outside the region. What if we allowed ourselves to recolor several? The next researcher gave a condition under which we could recolor an entire connected component along with the region we had removed. A researcher reviewing the argument pointed out that we still needed to show that such a component always exists.

As researchers propose further work, a **coordinator** checks for missing inputs and duplicate proposals and adds new tasks to a [dataflow graph](https://dspace.mit.edu/entities/publication/728d8925-9eb0-4cb5-911f-6d5cba4ea4c8). Each **node** represents one investigation with its own time and resource limits. An **edge** from A to B means that B needs a result from A before it can start. In the explorer above, the arrow from “Broaden the strategy” to “Check the conditions” tells us which argument the reviewer received.

### Scheduling

A task is ready once all the results it depends on are available. Each **worker** runs one node at a time, so with eight workers we can run up to eight investigations in parallel. The coordinator follows [fixed rules](https://github.com/LeProof/proofGraph/blob/main/docs/ARCHITECTURE.md#campaign-memory-and-convergence) to decide which tasks to run first. For instance, we generally assign at most two of the eight workers to checking existing arguments unless a worker would otherwise sit idle.

<a id="campaign-builder"></a>

In the demo below, we start with two workers. One researcher attempts a proof while the other searches for examples where the argument might fail. Try adding two more tasks, one to check the proof (the critic) and another to fix any gaps in the argument (the repair). After two rounds, one worker is free but the repair still cannot start. Inspect the repair node to see which results it is waiting for.

<!-- Add a critic and a repair, then advance a few rounds and inspect the nodes. Akin to a dataflow graph, it is clear that the repair requires the draft, the critic’s objection, and the search result. -->

[**BUILD AN EXPLORATION GRAPH**](docs/assets/framework-builder.html)

*In this demo, you choose the tasks and we have scripted the findings. When the search finishes in round two, select “Try the reduction” and open “Campaign memory” to send the result to the researcher still working on the proof.*

### Sharing results

The researcher attempting the repair needs the original argument, the critic's objections, and the results of the search. When the repair starts, ProofGraph passes along all three research packets and gives the researcher access to the corresponding artifacts. For instance, if the search turned up a counterexample, the researcher can test the revised argument on that same example.

A researcher can also save a **checkpoint** of its working directory so that another researcher can pick up where it left off. Suppose, however, that we want to combine two Lean proofs that different researchers have saved in files both called `lemma.lean`. To avoid overwriting either proof, we restore at most one checkpoint into the next researcher's working directory. The files from the other branch are available as read-only inputs, so the researcher can compare the two proofs before combining them.

We keep track of the particular version of each result that a researcher received. If we later realize that a lemma requires an additional hypothesis, we can go back and see which arguments we need to revisit. Similarly, if a researcher revises an argument, we can see which objection prompted the change.

A researcher can also use results from nodes it doesn't directly depend on. For instance, a researcher working on an entirely different approach may have already proved a lemma we need. When we proposed our task, we may not even have known we would need the lemma, let alone which node would prove it. At the start of each investigation, we give the researcher a snapshot of **campaign memory**. It can search through earlier claims, objections, and proofs and retrieve the corresponding artifacts. If the lemma is proved *during* the investigation, the researcher can still receive it through its inbox without changing the node's original inputs.

### Proof integration

Sometimes we only notice a gap in a proof when we try to put together the results of several investigations. Suppose one researcher reduces a problem to the case of connected graphs and another proves the desired result for 2-connected graphs. We still need to handle graphs with cut vertices. If we discover this at the end of the campaign, we may have no time left to investigate it. So after every eight research packets, the coordinator checks whether to assign a researcher to put together a proof using the results so far. If the researcher identifies a gap and proposes a way to address it, say a reduction along a cut vertex, the coordinator gives that task priority.

<a id="carrying-work-across-machines"></a>

## Campaign execution

We typically give a researcher up to 90 minutes to work on a particular task. Over the course of a 24-hour campaign, several researchers could end up working on successive versions of the same argument. We built an explorer to follow these investigations as the campaign progresses. For instance, you can inspect a proof, see which tasks depend on it, and prioritize or defer work that hasn't started.

### Distributed execution

The workers can all be on the same machine or distributed across several machines. In either case, a single coordinator updates the task graph and each worker runs its tools locally. We store the campaign history in local journals when running on one machine and use PostgreSQL for the graph and artifacts in distributed campaigns.

If a worker loses its connection just after submitting a proof, it may have no way of knowing whether the coordinator received it. The worker keeps a local copy until the coordinator acknowledges receipt. It can safely resubmit the proof since the coordinator recognizes duplicate submissions. Each worker periodically checks in with the coordinator over authenticated HTTPS. If it stops checking in and its lease expires, the coordinator can reassign the task to another worker while keeping a record of both attempts.

![A coordinator and PostgreSQL server shared by Linux and macOS workers](docs/assets/02-distributed-architecture.svg)

*[The three workers shown here](docs/assets/figure-2.html) can join a running campaign if their configurations were approved at the start.*

A [distributed campaign](https://github.com/LeProof/proofGraph/blob/main/docs/NETWORK_CAMPAIGNS.md) currently runs for 24 hours with up to eight active nodes, 100 nodes in total, and eight worker profiles. Locally, you can set your own deadline and remove the limits on node count and depth.

### Deadline consolidation

We can specify how much time to leave at the end of a campaign to put together the results. For campaigns lasting at least ten minutes, the default is 10% of the allotted time, capped at one hour. In a 24-hour campaign, we therefore stop assigning new research tasks at hour 23. The researchers have ten minutes to write up their findings. The same workers then run **accumulator** tasks, each of which summarizes a subset of the results. A final editor uses the summaries and the original files to assemble a report and a [proof dossier](https://github.com/LeProof/proofGraph/blob/main/docs/PROOF_PACKAGES.md) with the arguments, objections, and remaining gaps.

ProofGraph checks that a research packet has the required fields and that we can identify the sources of its results. We still need to check the mathematics.

<a id="case-studies"></a>

## Case studies

What would you have to check to believe each result? In the first example, a program can check individual graphs, but we need an argument that works for every size. In the second, the entire construction fits in a file, and we can check every edge. In the third, we can ask Lean to check the proof, then read the statement to see exactly what it says.

- [List strong edge-coloring](#case-strong-six)
- [Book Ramsey numbers](#case-book-ramsey)
- [Strong majority edge-colorings of Eulerian graphs](#case-eulerian-majority)

<a id="case-strong-six"></a>

### List strong edge-coloring

In a **strong edge-coloring**, two edges must receive different colors if they meet or if another edge joins their endpoints. Suppose we additionally specify a list of permitted colors for each edge. Even if we can strongly color the graph with six colors, we may not be able to do so from an arbitrary assignment of six-element lists. The [problem](https://arxiv.org/abs/2410.01049) asks for infinitely many cubic graphs (graphs in which every vertex has degree three) with strong chromatic index 6 and list strong chromatic index greater than 6.

We gave eight researchers 24 hours to work on this problem. One researcher showed how to extend a single example to an infinite family provided we could delete an edge and still have no strong coloring from the prescribed lists. At the time, the researchers hadn't found an example satisfying this condition. They eventually found a 32-vertex example and then a smaller one with **28 vertices**. They used the smaller graph to construct a connected, bridgeless, triangle-free example on **every even number of vertices from 36 onward**.

![A strong six-coloring of the 28-vertex cubic graph](docs/assets/case-strong-six.svg)

*[Open the construction](docs/assets/case-strong-six.html), turn on “Vertex numbers,” and select “Preserved core.” Look at the edge joining 12 and 27 as you increase the number of vertices from 28 to 36.*

#### Extending the construction

The next researcher needed both the 28-vertex graph and the lists of permitted colors. Deleting the edge joining 12 and 27 leaves 41 edges, each with a list of six colors drawn from a total of nine. Even after the deletion, there's no strong coloring from these lists.

To get the 36-vertex example in the figure, our [generator](docs/assets/strong-six/reproduction.zip) takes a cube on vertices 28 through 35 and deletes the edge joining 28 and 29. We then join 12 to 28 and 27 to 29. All 41 edges and the conflicts between them survive. More generally, we can replace the cube with any cubic graph admitting a strong six-coloring. By permuting the colors on the second graph, we can extend the ordinary six-coloring as well.

Could we start with *any* graph of maximum degree three admitting a strong six-coloring and complete it to a cubic graph that admits one? Another researcher found an 11-vertex counterexample with just one vertex `v` of degree two. In every strong six-coloring, the edges incident to `v` or either of its neighbors use all six colors. This rules out adding a third edge at `v` even if we allow recoloring.

The researcher putting together the [proof](docs/assets/strong-six/theorem-progress.md) retrieved both the construction and the counterexample from campaign memory. To see why the counterexample doesn't cause us any trouble, recall that we already have a strong six-coloring of the 28-vertex graph *before* we delete the edge joining 12 and 27.

<a id="case-book-ramsey"></a>

### Two missing Ramsey constructions

A book `Bₖ` consists of `k` triangles sharing an edge. The Ramsey number `R(Bₖ, Bℓ)` is the smallest number of vertices for which every red–blue coloring of the complete graph contains a red `Bₖ` or a blue `Bℓ`.

We asked the researchers to [find a general construction](https://github.com/LeProof/proofGraph/blob/main/benchmarks/book_ramsey_2026_10_14/problem.txt) for pairs of books whose sizes differ by one. For instance, we know that every red–blue coloring of the complete graph on 235 vertices contains a red `B₅₈` or a blue `B₅₉`. To determine the Ramsey number exactly, it thus suffices to exhibit a coloring on 234 vertices avoiding both.

We also asked the researchers to save any individual colorings they found as they worked on the general problem. Two of these were missing from the collection we assembled before the run, one on 234 vertices for this pair of books and another on 238 vertices for the next pair. Together with the [known upper bounds](https://dualverse.ai/station/math/book-ramsey-numbers/), these give us

R(B₅₈, B₅₉) = **235**<br>
R(B₅₉, B₆₀) = **239**

To check the first coloring, pick a red edge `uv`. Each common red neighbor of `u` and `v` gives us one page of a red book. The largest count over all red edges is 57, one short of a red `B₅₈`. The largest blue book has 58 pages, also one short.

![Upper triangle of the adjacency matrix for the 234-vertex coloring. Each square represents one edge.](docs/assets/case-book-ramsey.svg)

*[Select an edge in either coloring](docs/assets/case-book-ramsey.html) to see its pages. The marks along the top and left of the matrix show which vertices complete the triangles.*

The figure and the [checker](docs/assets/book-ramsey/check-witness.py) use the same two artifacts from the campaign, the colorings on [234 vertices](docs/assets/book-ramsey/witness59.json) and [238 vertices](docs/assets/book-ramsey/witness60.json). We specified an ordering of the edges in the problem statement, so each researcher could save a coloring as a string of zeros and ones. Another researcher could then check it without having to run any of the code used to find it.

<a id="case-eulerian-majority"></a>

### Strong majority edge-colorings of Eulerian graphs

We asked four researchers to resolve [Conjecture 5 of Antoniuk, Prorok, and Salia](https://arxiv.org/pdf/2607.00212#page=3). Does every Eulerian graph admit a strong majority edge-coloring with three colors? Here, an Eulerian graph is a finite, connected, simple graph in which every vertex has even degree. In a **strong majority edge-coloring**, pick any edge `uv` and look at all the *other* edges incident to `u` or `v`. At most half of them can have any one color.

The researchers ended up proving a stronger statement than we asked for. We can always find such a three-coloring in which **the sizes of any two color classes differ by at most one**. In both colorings of the eight-cycle below, the top edge and one of its neighbors have color 0. In the [first case study](#case-strong-six), these two edges would have to receive different colors. Here, all we need is for the two neighbors of each edge to have different colors from each other. Both colorings work, but only the second splits the edges as evenly as possible among the three colors.

![Two strong majority edge-colorings of an eight-cycle. The first uses the three colors 4, 2, and 2 times. The second uses them 3, 3, and 2 times.](docs/assets/case-eulerian-majority.svg)

*[Click the top edge of the first cycle](docs/assets/case-eulerian-majority.html) to change its color from 0 to 1. The class sizes are now 3, 3, and 2. Click again to change it to 2. The classes are still as even as possible, but the two edges marked × now each have two neighbors of color 2.*

#### Strengthening the conjecture

The [bound on the sizes of the color classes](https://github.com/LeProof/math/blob/main/preprints/eulerian-majority/discovery.md) came from a researcher investigating what happens if we take an Euler tour and color the edges `0, 1, 2, 0, 1, 2, ...` in order. If the number of edges isn't divisible by three, the pattern breaks when we return to the starting vertex. The eight-cycle above came up as an example of why it matters *which* color we repeat. In the first coloring, two pairs of consecutive edges get color 0. In the second, one pair gets color 0 and the other gets color 1.

Meanwhile, another researcher was trying to split the graph while preserving certain cuts. This investigation produced Lean lemmas for the reduction and the finite cases, which a later researcher used to prove that three colors suffice. A researcher continuing this line of work then [formalized the stronger statement](https://github.com/LeProof/math/blob/main/lean/eulerian-majority/Verify.lean) that had come out of the investigation of Euler tours.

The [original Lean proof](https://github.com/LeProof/math/tree/main/lean/eulerian-majority) joined eight pieces into four trails by building a triangle of trails along the way. About two and a half hours into the run, a researcher working through that proof found a [direct way to join the pieces](https://github.com/LeProof/math/blob/main/lean/eulerian-majority/Routes.lean). The researcher assembling the final report kept both derivations. We used the shorter one in the [paper](https://github.com/LeProof/math/blob/main/preprints/eulerian-majority/paper.pdf), and you can check either one in Lean.

<a id="try-it"></a>

## Run a campaign

You can use our [problem template](https://github.com/LeProof/proofGraph/blob/main/problems/research_problem_template.txt) to write `problem.txt`. Include the definitions, known results, and any special cases you'd be interested in if the full problem remains open.

You'll need [ProofGraph](https://github.com/LeProof/proofGraph), Python 3.14 or newer, an authenticated Codex or Claude Code client, and the mathematical tools your problem requires. Once you've [set up a worker](https://github.com/LeProof/proofGraph/blob/main/docs/RUNNING_PROOFGRAPH.md), you can start a 24-hour campaign with the command below.

In this example, we allow up to 8 GiB of memory per node and reserve 2 GiB for the host. On Linux, we use cgroups to enforce the memory limit. On macOS, a watchdog periodically checks memory usage, so a worker can exceed the limit between checks.

```bash
proofgraph-adaptive \
  --run-root "$PWD/runtime/first-campaign" \
  --problem "$PWD/problem.txt" \
  --workers 1 --max-concurrent 1 \
  --max-nodes unlimited --max-depth unlimited \
  --node-memory-high-bytes 6442450944 \
  --node-memory-bytes 8589934592 --node-swap-bytes 0 \
  --host-memory-reserve-bytes 2147483648 \
  --run-wall-time-ms 86400000 --ui-port 8785
```

Open `http://127.0.0.1:8785/` to follow the campaign.

<a id="sources"></a>

## References

1. [An infinite family of doubly saturated R(3,t)-good graphs](https://arxiv.org/abs/2608.06440).
2. [List strong and list normal edge-coloring of (sub)cubic graphs](https://arxiv.org/abs/2410.01049). [Our construction](docs/assets/strong-six/theorem-progress.md).
3. [Book Ramsey verification notebook](https://dualverse.ai/station/math/book-ramsey-numbers/). [Our checker results](docs/assets/book-ramsey/verification.json).
4. [Strong majority edge colorings of Eulerian graphs](https://github.com/LeProof/math/tree/main/preprints/eulerian-majority). [Campaign record](https://github.com/LeProof/math/blob/main/preprints/eulerian-majority/discovery.md) and [Lean proof of the stronger theorem](https://github.com/LeProof/math/blob/main/lean/eulerian-majority/Verify.lean).
5. [First Version of a Data Flow Procedure Language](https://dspace.mit.edu/entities/publication/728d8925-9eb0-4cb5-911f-6d5cba4ea4c8).

[^researcher]: We use *agent* and *researcher* interchangeably throughout this post.
