import { Link, useParams } from 'react-router-dom';

// Quantum Computing — a beginner-friendly track of short, animated lessons.
// Mirrors the ML Foundations track: each lesson's animation is a self-contained
// HTML file shipped as a static asset under
// public/lessons/quantum-computing/animations/ and embedded below in an iframe,
// so new lessons can be added without touching app code: drop the HTML file in
// that folder and add one entry to LESSONS. Each lesson ends with one
// check-your-understanding question. Topic provenance (which Microsoft Learn
// module or Quantum Kata each lesson is based on) lives in the track plan
// file, not on the page: lessons stay original and generic.
const LESSONS = [
  {
    slug: 'what-quantum-computing-is',
    title: 'What Quantum Computing Is (and Isn’t)',
    intro:
      'A classical computer stores information in bits — each one is a 0 or a 1, and it works through possibilities one at a time. A quantum computer stores information in qubits, which can hold a mix of 0 and 1 at the same time, and qubits can be linked so their states depend on each other. That lets a quantum computer explore many possibilities in a structured way at once — but only for certain kinds of problems. It is a specialist tool, not a faster laptop: it will not load web pages quicker or make your spreadsheets snappier.',
    animation: '/lessons/quantum-computing/animations/what-quantum-computing-is.html',
    check: {
      question:
        'A friend says a quantum computer is just a super-fast laptop that will make every program run faster. What is wrong with that?',
      answer:
        'A quantum computer only speeds up specific kinds of problems — searching unsorted data, factoring large numbers, simulating molecules. For everyday tasks like loading a web page, a classical computer is faster, cheaper, and better. Quantum computers are specialists that work alongside classical computers, not replacements for them.',
    },
  },
  {
    slug: 'the-qubit',
    title: 'The Qubit',
    intro:
      'A bit is either 0 or 1. A qubit is richer: it can be 0, 1, or any mix of the two. The mix is written as a state vector, |ψ⟩ = α|0⟩ + β|1⟩, where the two numbers α and β are called amplitudes — they say how much of each outcome is in the mix. The amplitudes are not the probabilities themselves; their squares are. Measure the qubit and you get 0 with probability |α|² and 1 with probability |β|², and the two probabilities always add to 1. The moment you measure, the mix collapses: the qubit becomes whichever outcome you saw, and the other possibility is gone. Worked example: a qubit in the state (3/5)|0⟩ + (4/5)|1⟩ gives 0 with probability (3/5)² = 9/25 = 36% and 1 with probability (4/5)² = 16/25 = 64%.',
    animation: '/lessons/quantum-computing/animations/the-qubit.html',
    check: {
      question:
        'A qubit is in the state |ψ⟩ = (1/√2)|0⟩ + (1/√2)|1⟩. If you measure it, what is the probability of seeing 0, and what happens to the qubit right after the measurement?',
      answer:
        'The probability of 0 is (1/√2)² = 1/2, so 50% — and the same 50% for 1. Measuring collapses the mix: if you saw 0, the qubit is now exactly |0⟩, so measuring it again gives 0 every time. One measurement tells you the outcome, not the mix — the 50/50 only shows up if you prepare the same state and measure it many times over.',
    },
  },
  {
    slug: 'first-quantum-program',
    title: 'Your First Quantum Program: A Quantum Random Number Generator',
    intro:
      'A quantum program is a short list of steps run on qubits: start with a fresh qubit, apply gates to shape it, then measure to read an answer out. The classic first program is a quantum coin flip — one random bit, in three lines (shown here in Q#, the example language used through this track): "use q = Qubit();" borrows a fresh qubit, which always starts in |0⟩; "H(q);" applies a Hadamard gate, mixing it into an even 50/50 superposition of |0⟩ and |1⟩; "return M(q);" measures it, collapsing the mix to a 0 or a 1, fifty-fifty. Worked example: run the program once and you might get 1. Run it eight times and you might get 1 0 1 1 0 0 1 0 — read as a byte, 10110010, which is 178 in decimal. Run it again and you get a different byte. A classical random-number generator follows a formula from a starting seed, so its numbers are really a fixed sequence in disguise; here there is no seed and no formula — the randomness comes from measuring a superposition, fresh on every run.',
    animation: '/lessons/quantum-computing/animations/first-quantum-program.html',
    check: {
      question:
        'What happens if you leave out the H(q) line — the Hadamard step — and run the program? What do you get every time, and why?',
      answer:
        'You get 0 every single time. A fresh qubit always starts in |0⟩, and measuring it without changing it just reads that 0 back. The Hadamard is what creates the 50/50 mix — without it there is no randomness at all. The randomness comes from measuring a superposition, not from the measurement itself: measure a qubit that is already certain and you learn nothing new.',
    },
  },
  {
    slug: 'dirac-notation-bloch-sphere',
    title: 'Dirac Notation and the Bloch Sphere',
    intro:
      'Dirac notation is the shorthand for writing qubit states. A state is written as a ket, |ψ⟩ — the angle brackets are just a container for the label inside. Flip a ket around and you get its mirror image, a bra, ⟨ψ|. Put a bra and a ket together and you get a bracket, ⟨φ|ψ⟩, which measures how much two states agree: 1 means identical, 0 means completely different — orthogonal. A measurement probability is a bracket in disguise: the chance of seeing 0 is |⟨0|ψ⟩|², the overlap of your state with |0⟩, squared. The Bloch sphere is the picture that goes with the notation: every possible single-qubit state is one point on a sphere. The north pole is |0⟩, the south pole is |1⟩, and every other point is a mix. Two angles pin the point down: θ, measured down from the north pole, sets the probabilities — P(0) = cos²(θ/2), P(1) = sin²(θ/2); and φ, the angle around the equator, is the phase — it changes nothing about the measurement probabilities, but it is a real part of the state, and gates can feel it. Worked example: the state (1/√2)|0⟩ + (1/√2)|1⟩ sits on the equator at θ = 90°, φ = 0° — the point called |+⟩. Its mirror image across the sphere, (1/√2)|0⟩ − (1/√2)|1⟩, sits opposite at φ = 180° — the point called |−⟩. Both measure 50/50, and ⟨+|−⟩ = 0: they are as different as two qubit states can be, even though a plain measurement cannot tell them apart.',
    animation: '/lessons/quantum-computing/animations/dirac-notation-bloch-sphere.html',
    check: {
      question:
        'A qubit sits at θ = 120°, φ = 0° on the Bloch sphere. What is the probability of measuring 0, and is the state closer to |0⟩ or to |1⟩?',
      answer:
        'P(0) = cos²(θ/2) = cos²(60°) = (1/2)² = 25%, so P(1) = 75% — the state is closer to the south pole, |1⟩. Any point below the equator (θ > 90°) makes 1 more likely than 0. The φ = 0° only says which side of the sphere the point is on; it does not change the probabilities.',
    },
  },
  {
    slug: 'superposition-hands-on',
    title: 'Superposition, Hands-On',
    intro:
      'The Hadamard gate, H, is the mixer: it turns a certain qubit into an even 50/50 mix. H|0⟩ = |+⟩ = (|0⟩ + |1⟩)/√2 and H|1⟩ = |−⟩ = (|0⟩ − |1⟩)/√2 — both measure 50/50, but the minus sign in |−⟩ is a real difference: a plain measurement cannot see it, but the next gate can. The most useful fact about H is that applying it twice cancels it out: H² is the identity, so H|+⟩ = |0⟩ and H|−⟩ = |1⟩. Superposition is a reversible turn you can undo, not randomness being injected. And before you measure anything, you can ask a simulator to print the whole state vector — every amplitude, minus sign included — which is how you check a circuit: the printout shows the mix itself, while one measurement only ever shows a single outcome. Worked example: start in |0⟩, apply H once, and you have |+⟩ — measure 100 times and you land near 50 zeros and 50 ones. Apply H a second time and the mix undoes itself: you are back at |0⟩, and every measurement gives 0. The same happens from |1⟩: H gives |−⟩, and a second H returns |1⟩.',
    animation: '/lessons/quantum-computing/animations/superposition-hands-on.html',
    check: {
      question:
        'A qubit starts in |1⟩. You apply H twice, then measure. What do you get — and what would you have got if you had measured after just one H?',
      answer:
        'After two H gates you are back at |1⟩, so you measure 1 every single time: H|1⟩ = |−⟩, and H|−⟩ = |1⟩, because the second Hadamard undoes the first. If you had measured after just one H, you would be in |−⟩ — an even 50/50 mix — so you would see about half 0s and half 1s over many runs. The two-H result is the proof: superposition is a reversible rotation, not randomness.',
    },
  },
  {
    slug: 'single-qubit-gates',
    title: 'Single-Qubit Gates',
    intro:
      'A gate is a move you can make to a qubit — a rotation of its state on the Bloch sphere. Every gate is reversible: each one has an inverse that undoes it, and no gate ever changes the total probability, which always stays 1. There are only a few single-qubit gates you need to know by name. X is the bit-flip: it swaps |0⟩ and |1⟩, like a classical NOT. Z is the phase-flip: it leaves |0⟩ alone and flips the sign of |1⟩, so Z|1⟩ = −|1⟩ and Z|+⟩ = |−⟩ — the probabilities do not change at all, only the phase. Y does both at once: it flips the bit and adds a phase. H is the mixer you already know: it turns |0⟩ into |+⟩ and |1⟩ into |−⟩. Then come the smaller turns around the north–south axis: S is a quarter-turn of phase (S|1⟩ = i|1⟩, and two S gates make a Z), and T is an eighth-turn (T|1⟩ = e^{iπ/4}|1⟩, and two T gates make an S). Finally there are the rotation gates Rx, Ry and Rz, which turn the state by any angle you choose around an axis — X, Y and Z are just 180° rotations, and S and T are smaller turns of the same kind. Worked example: start in |0⟩ and apply H, then Z, then H again. H makes |+⟩, Z flips it to |−⟩, and the second H turns |−⟩ into |1⟩ — so H–Z–H turns |0⟩ into |1⟩. Leave out the Z and the two Hadamards simply cancel, leaving |0⟩. The Z gate changes nothing a direct measurement could see, yet it completely changes the outcome: that is why phase matters.',
    animation: '/lessons/quantum-computing/animations/single-qubit-gates.html',
    check: {
      question:
        'A qubit starts in |0⟩. You apply H, then Z, then H, and measure. What do you get every time — and what would you have got if you had left the Z out?',
      answer:
        'With the Z you get 1 every time: H|0⟩ = |+⟩, Z flips the phase so |+⟩ becomes |−⟩, and H|−⟩ = |1⟩. Without the Z, the two Hadamards cancel — H² is the identity — so you are back at |0⟩ and measure 0 every time. A phase flip is invisible to a measurement taken right after it, but the next gate can feel it, and here it flips the final answer from 0 to 1.',
    },
  },
  {
    slug: 'measurement',
    title: 'Measurement',
    intro:
      'Measurement is how a quantum answer leaves the quantum world: it reads a qubit and returns a plain classical bit, 0 or 1. But it is not a peek at the mix — it is a collapse. The probabilities come from the amplitudes, P(0) = |α|² and P(1) = |β|², yet one measurement only ever shows a single outcome, never the probabilities themselves. And the moment you measure, the mix is gone: the qubit becomes whichever outcome you saw, so measuring the same qubit again gives the same answer every time. To learn the probabilities you have to prepare the same state over and over and count the outcomes — each fresh copy is a new roll of the same loaded dice. There is one more subtlety: the measurement itself is a choice. The plain way reads in the Z basis, 0 versus 1. But you can measure in a different basis — apply an H gate first, then read — and that asks a different question: is the state |+⟩ or |−⟩? That matters, because some states are twins in one basis and strangers in another: |+⟩ and |−⟩ both measure 50/50 the plain way, so no plain measurement can tell them apart, yet in the X basis |+⟩ always gives 0 and |−⟩ always gives 1. Worked example: a qubit in the state (3/5)|0⟩ + (4/5)|1⟩ gives 0 with probability (3/5)² = 36% and 1 with probability (4/5)² = 64%. Suppose you measure it and see 1: the qubit has collapsed to exactly |1⟩, and measuring it again gives 1 every single time. The 36/64 split only appears across many fresh preparations — one measurement tells you the outcome, not the mix.',
    animation: '/lessons/quantum-computing/animations/measurement.html',
    check: {
      question:
        'One qubit is in |+⟩ and another is in |−⟩. You measure both the plain way (the Z basis). What do you see — and how could a different measurement tell the two states apart?',
      answer:
        'Both measure 50/50 the plain way, so the outcomes tell you nothing: you see a mix of 0s and 1s from either qubit, and no plain measurement can distinguish |+⟩ from |−⟩. Measure in the X basis instead — apply an H gate first, then read: |+⟩ always gives 0 and |−⟩ always gives 1, because H|+⟩ = |0⟩ and H|−⟩ = |1⟩. The two states are as different as states can be (their overlap is zero), but only the right measurement question reveals the difference.',
    },
  },
  {
    slug: 'multi-qubit-systems',
    title: 'Multi-Qubit Systems and Joint Measurement',
    intro:
      'One qubit holds a mix of two outcomes, 0 and 1. Two qubits hold a mix of four: 00, 01, 10 and 11. The register is written as one state with four amplitudes — one for each outcome — and the probabilities, the squares of the amplitudes, always add to 1. Three qubits need eight amplitudes, four need sixteen, and ten need 1,024: the number of outcomes doubles with every qubit you add, 2^n in total. That is the whole reason a quantum computer can hold so much at once — and also why simulating one on a classical computer gets hard so fast. If the two qubits are independent, the joint state is just the product of the two single-qubit states — the tensor product, written ⊗. Each qubit keeps its own mix, and the joint probabilities multiply: a 50/50 qubit next to a certain-0 qubit gives 00 half the time and 10 half the time, never 01 or 11. Measuring the register reads out a whole bitstring at once. But you can also measure just one qubit of the register — a partial measurement. That collapses only the qubit you read; the other one survives, re-weighted to the outcomes that are still possible. And a measurement is a question you choose: each qubit can be read in the Z basis (0 vs 1), the X basis (+ vs −), or the Y basis — the three Pauli bases — and a joint measurement can ask about a combination, like whether the two bits agree (Z⊗Z, the parity). Worked example: put the first qubit in |+⟩ and the second in |0⟩. The joint state is |+⟩⊗|0⟩ = (|00⟩ + |10⟩)/√2. Measure the whole register and you get 00 with probability 50% and 10 with probability 50%; 01 and 11 never appear, because the second qubit is certain 0. Measure only the first qubit and get 1: the second qubit is still |0⟩ — reading one independent qubit leaves the other untouched. Not every two-qubit state splits into a product like this one — the ones that do not are entangled, and that is the next lesson.',
    animation: '/lessons/quantum-computing/animations/multi-qubit-systems.html',
    check: {
      question:
        'A register has three qubits, each in |+⟩. How many outcomes can measuring the whole register give, and what is the probability of seeing 000? And what happens to the other two qubits if you measure only the first one and get 1?',
      answer:
        'Eight outcomes — 2³ — each equally likely, so 000 has probability 1/8: each qubit contributes a factor of 1/2, since (1/√2)² = 1/2, three times over. Measuring the first qubit only collapses just that qubit: it becomes |1⟩, and the other two are untouched, still in |+⟩|+⟩. The three qubits are independent, so reading one leaves the rest exactly as they were — the state splits into a product, and a partial measurement only touches the part you read.',
    },
  },
  {
    slug: 'entanglement-bell-states',
    title: 'Entanglement and Bell States',
    intro:
      'Two qubits can be linked in a way that has no classical counterpart: entangled. The simplest entangled pair is the Bell state Φ⁺ = (|00⟩ + |11⟩)/√2. Measure the whole register and you get 00 half the time and 11 half the time — 01 and 10 never appear. Measure just the first qubit and you instantly know the second: see 0 and the second is certainly 0, see 1 and it is certainly 1 — even though each qubit on its own, measured alone, is a perfectly random 50/50 coin. That is the strange part: neither qubit has a state of its own. You cannot write Φ⁺ as a product of two single-qubit states: a product (a|0⟩ + b|1⟩) ⊗ (c|0⟩ + d|1⟩) would need the |00⟩ and |11⟩ terms to be non-zero while the |01⟩ and |10⟩ terms are zero, and the arithmetic makes that impossible — if a and d are both non-zero, then the |01⟩ term ad cannot be zero. The pair has a joint state that its parts do not have. Entangled pairs are made with two gates: a Hadamard on the first qubit, then a CNOT — a controlled-NOT that flips the second qubit only where the first is 1. Start in |00⟩, apply H to the first qubit and you have (|00⟩ + |10⟩)/√2 — still two independent qubits, each with its own state. Apply the CNOT and the |10⟩ term becomes |11⟩, giving (|00⟩ + |11⟩)/√2 — and now the qubits can no longer be described separately. There are four Bell states in total: Φ⁺ = (|00⟩ + |11⟩)/√2 and Φ⁻ = (|00⟩ − |11⟩)/√2, in which the bits always agree, and Ψ⁺ = (|01⟩ + |10⟩)/√2 and Ψ⁻ = (|01⟩ − |10⟩)/√2, in which they always disagree — the minus sign changes the phase, not the probabilities. Worked example: prepare Φ⁺ and measure the register 100 times — you land near 50 × 00 and 50 × 11, and never see 01 or 10. Now take a fresh pair and measure only the first qubit: half the time you see 0 and the second qubit becomes certainly |0⟩; half the time you see 1 and it becomes certainly |1⟩. Compare with the independent pair |+⟩⊗|0⟩ from the last lesson: measuring its first qubit never changes the second, because the two still have states of their own.',
    animation: '/lessons/quantum-computing/animations/entanglement-bell-states.html',
    check: {
      question:
        'A pair of qubits is in the Bell state Φ⁺ = (|00⟩ + |11⟩)/√2. You measure the first qubit and see 1. What is the second qubit now — and could this state have been written as two separate single-qubit states?',
      answer:
        'The second qubit is now certainly |1⟩: in Φ⁺ the two bits always agree, so seeing 1 on the first fixes the second to 1 — even though, before the measurement, each qubit on its own was 50/50. And no, it cannot be written as a product: a product (a|0⟩ + b|1⟩) ⊗ (c|0⟩ + d|1⟩) would need ac = 1/√2 and bd = 1/√2 for the |00⟩ and |11⟩ terms, while ad = 0 and bc = 0 for the |01⟩ and |10⟩ terms — but if a and d are both non-zero, ad cannot be zero. That impossibility is what entanglement is: the pair has a state that neither qubit has on its own.',
    },
  },
  {
    slug: 'quantum-teleportation',
    title: 'Quantum Teleportation',
    intro:
      'Entanglement lets you move a quantum state without moving the qubit that holds it — that is quantum teleportation. Alice has a qubit in a state |ψ⟩ = α|0⟩ + β|1⟩ she wants to send to Bob, and the two of them already share an entangled pair in the Bell state Φ⁺. The protocol has three moves. First, Alice entangles her message qubit with her half of the pair: a CNOT with the message qubit as the control, then a Hadamard on the message qubit. Second, Alice measures her two qubits, which gives two ordinary classical bits — 00, 01, 10 or 11, each equally likely — and that measurement destroys her copy of |ψ⟩: a quantum state cannot be copied, so the original is gone the moment it is read. Third, Alice sends the two bits to Bob by any ordinary channel — a phone call, a radio link — and Bob applies a correction to his half of the pair that depends on the bits: 00 means do nothing, 01 means apply X, 10 means apply Z, 11 means apply X then Z. After the correction, Bob’s qubit is exactly |ψ⟩. The state has moved; no qubit travelled anywhere. Two things teleportation cannot do: it cannot go faster than light, because before the classical bits arrive Bob’s qubit holds nothing about |ψ⟩ — it is a featureless 50/50 mix no matter what |ψ⟩ was — and it cannot copy a state, because Alice’s measurement erases the original. Worked example: teleport |ψ⟩ = (3/5)|0⟩ + (4/5)|1⟩. Each of Alice’s four outcomes has probability 1/4. Suppose she measures 01: Bob holds (4/5)|0⟩ + (3/5)|1⟩ — the amplitudes are swapped — so he applies X, swapping them back, and his qubit is exactly |ψ⟩.',
    animation: '/lessons/quantum-computing/animations/quantum-teleportation.html',
    check: {
      question:
        'Alice measures 10. What correction does Bob apply — and why can’t Bob recover the state before the two classical bits reach him?',
      answer:
        'Bob applies Z: for the outcome 10 his qubit holds α|0⟩ − β|1⟩, and Z flips the sign of the |1⟩ term, giving back α|0⟩ + β|1⟩ = |ψ⟩. Before the bits arrive he cannot recover anything: his qubit measures 50/50 for every possible |ψ⟩, so it carries no information about the state at all. The entanglement alone sends nothing — the two classical bits are what tell him which correction to apply, and they travel no faster than light.',
    },
  },
  {
    slug: 'superdense-coding',
    title: 'Superdense Coding',
    intro:
      'Entanglement is not just a curiosity — it is a resource you can spend. Superdense coding is the first protocol that spends it: it sends two classical bits by shipping only one qubit. Here is the deal. Alice and Bob already share an entangled pair in the Bell state Φ⁺, one qubit each. Alice wants to send Bob a two-bit message — 00, 01, 10 or 11. She does it by touching only her own qubit: she applies one of four gates to her half, and each gate turns the shared pair into a different Bell state. Doing nothing (the identity) leaves Φ⁺; an X flip makes Ψ⁺; a Z flip makes Φ⁻; X then Z makes Ψ⁻. Four messages, four Bell states — the two bits are now stored in which Bell state the pair is in. Then Alice sends her single qubit to Bob. Bob now holds both qubits, and he reads the message out with a Bell measurement: a CNOT with Alice’s qubit as the control, a Hadamard on Alice’s qubit, then a plain measurement of both. Φ⁺ reads out as 00, Ψ⁺ as 01, Φ⁻ as 10, Ψ⁻ as 11 — always the two bits Alice chose. One qubit travelled; two bits arrived. Why does this not break the rules? A lone qubit can carry at most one classical bit — that is a hard limit. The second bit rode on the entanglement Alice and Bob shared in advance: the pair was set up before the message was even chosen. And it does not send anything faster than light, because Bob can read nothing until Alice’s qubit physically reaches him. Worked example: Alice wants to send 10. She applies Z to her half of Φ⁺, turning the pair into Φ⁻ = (|00⟩ − |11⟩)/√2, and sends her qubit to Bob. Bob’s Bell measurement — the CNOT turns Φ⁻ into (|00⟩ − |10⟩)/√2, the Hadamard turns that into |10⟩ — reads out 10, exactly the bits Alice sent.',
    animation: '/lessons/quantum-computing/animations/superdense-coding.html',
    check: {
      question:
        'Alice wants to send the message 11. Which gate does she apply to her half of the pair, what Bell state does the pair become, and what does Bob’s Bell measurement read out? And why could she not have sent two bits by shipping one qubit with no shared pair?',
      answer:
        'She applies X then Z (either order — the difference is only a global minus sign, which is not a physical difference). Her half flips and gains a phase, and the pair becomes Ψ⁻ = (|01⟩ − |10⟩)/√2. Bob’s Bell measurement turns Ψ⁻ into |11⟩, so he reads 11. Without the shared pair there would be nothing for the gates to act on jointly: a single qubit sent alone can carry at most one classical bit — Alice could encode one bit as |0⟩ or |1⟩, but the second bit would have nowhere to go, and Bob would have to guess it. The entanglement set up in advance is what carries the second bit.',
    },
  },
  {
    slug: 'quantum-circuits-oracles',
    title: 'Quantum Circuits and Oracles',
    intro:
      'A quantum circuit is a picture of a quantum program: each horizontal wire is a qubit, time runs left to right, and each box on a wire is a gate. You have already been reading circuits this way — a Hadamard on the top wire, a CNOT joining two wires — without calling them that. Circuits matter because real quantum algorithms are not written as one long list of gates; they are built from named blocks, and the most important block is the oracle. An oracle is a box that stands for a classical function f — it computes f without telling you how. You hand it an input, it hands back the answer, and the algorithm that calls it never looks inside. That sounds like cheating, but it is how algorithm designers count cost: the question is not how fast f is to compute, it is how many times the algorithm has to ask. If a quantum algorithm answers a question with one oracle call where a classical one needs many, that is a genuine speedup — and the next lesson is the first example. There are two ways to package a function as an oracle. The bit oracle writes the answer into an extra qubit: U_f |x⟩|y⟩ = |x⟩|y ⊕ f(x)⟩. Give it the input x and a spare qubit y, and it flips the spare qubit exactly when f(x) = 1. The phase oracle stores the same answer as a sign: U_f |x⟩ = (−1)^f(x) |x⟩ — the amplitude of |x⟩ flips sign when f(x) = 1, and stays put when f(x) = 0. The two are the same box, wired differently, and the trick that converts one into the other is called phase kickback. Prepare the spare qubit in the state |−⟩ = (|0⟩ − |1⟩)/√2. That state is special: flipping it changes nothing but a minus sign, X|−⟩ = −|−⟩. So when the bit oracle flips the spare qubit — which it does exactly when f(x) = 1 — the minus sign has nowhere to go but back onto the input: U_f |x⟩|−⟩ = (−1)^f(x) |x⟩|−⟩. The spare qubit comes out exactly as it went in, |−⟩, and the input now carries the answer as a phase. A phase is invisible to a direct measurement — |+⟩ and |−⟩ both measure 50/50 — but the next gate can feel it, and that is the whole point: algorithms like the one in the next lesson read the phase out with interference. Worked example: take f(x) = NOT x, so f(0) = 1 and f(1) = 0. The bit oracle flips the spare qubit when the input is 0 and leaves it when the input is 1: |0⟩|0⟩ becomes |0⟩|1⟩, while |1⟩|0⟩ stays |1⟩|0⟩. With the spare qubit in |−⟩, the phase oracle gives −|0⟩ for input 0 and +|1⟩ for input 1 — so on the superposition |+⟩ = (|0⟩ + |1⟩)/√2 it returns (−|0⟩ + |1⟩)/√2, which is |−⟩ up to an overall minus sign that carries no information. Constant functions do nothing at all to |+⟩: if f is always 0 nothing flips, and if f is always 1 both terms flip, which is again just an overall sign. So the phase oracle sorts functions into two camps — the constants leave |+⟩ alone, and the balanced ones (identity, NOT) turn it into |−⟩. That sorting is exactly what the next lesson exploits.',
    animation: '/lessons/quantum-computing/animations/quantum-circuits-oracles.html',
    check: {
      question:
        'Take f(x) = x, the identity: f(0) = 0 and f(1) = 1. What does the phase oracle do to the superposition |+⟩ — and would a plain measurement of the result tell you anything had happened?',
      answer:
        'It turns |+⟩ into |−⟩: the |0⟩ term keeps its sign, since f(0) = 0, while the |1⟩ term flips, since f(1) = 1, giving (|0⟩ − |1⟩)/√2 = |−⟩. A plain measurement would tell you nothing — |+⟩ and |−⟩ both measure 50/50, so the probabilities are identical and the phase leaves no trace. To see the difference you need another gate, like a Hadamard, to turn the phase difference into a probability difference. That interference is what the next lesson uses.',
    },
  },
  {
    slug: 'deutsch-jozsa-algorithm',
    title: 'The Deutsch–Jozsa Algorithm',
    intro:
      'The last lesson ended with a sorting trick: the phase oracle turns |+⟩ into |−⟩ exactly when the function is balanced, and leaves it alone when the function is constant. The Deutsch–Jozsa algorithm is what you get when you finish that idea — one extra gate reads the sorting out, and the answer is certain. Here is the setup. You are handed a black-box function f that takes n bits and returns one bit, with a promise: f is either constant — the same answer for every input — or balanced — exactly half the inputs give 0 and half give 1. You may ask the oracle for f(x) as many times as you like; the question is how many asks you need to tell which kind f is. Classically the answer is disappointing: in the worst case you need 2^(n−1) + 1 queries. You could see four 0s in a row and still not know, because a balanced function on three bits has four 0s. The Deutsch–Jozsa algorithm does it with exactly one query, and the measurement is certain, not a guess. The circuit, for one input bit, is: start in |0⟩|1⟩, apply a Hadamard to both qubits to get |+⟩|−⟩, apply the phase oracle, then apply a Hadamard to the first qubit and measure it. The oracle stamps the answer onto the input as a phase: the |0⟩ term picks up (−1)^f(0) and the |1⟩ term picks up (−1)^f(1). If f is constant, both terms pick up the same sign, so the state is still |+⟩ up to an overall sign — and the final Hadamard turns it back into |0⟩, which you measure. If f is balanced, the two terms pick up opposite signs, so the state is |−⟩ — and the final Hadamard turns that into |1⟩. Measure 0 and f is constant; measure 1 and f is balanced; there is no chance of being wrong, because the two outcomes are perfectly separated. With n input bits the same circuit works: start with n zeros and one 1, Hadamards everywhere, one oracle call, Hadamards on the input qubits, measure. A constant function always gives all zeros; a balanced one never does. Worked example: take f(x) = NOT x from the last lesson — f(0) = 1, f(1) = 0, so it is balanced. After the first Hadamards the state is |+⟩|−⟩. The oracle flips the sign of the |0⟩ term (f(0) = 1) and leaves the |1⟩ term alone (f(1) = 0), giving (−|0⟩ + |1⟩)/√2 = −|−⟩. The final Hadamard turns |−⟩ into |1⟩, so you measure 1 — balanced, with certainty. Classically you would have needed both f(0) and f(1) — two queries — to reach the same conclusion. For three input bits the gap is five classical queries in the worst case against one quantum query; for ten it is 513 against one.',
    animation: '/lessons/quantum-computing/animations/deutsch-jozsa-algorithm.html',
    check: {
      question:
        'A function f on three input bits is promised constant or balanced. In the worst case, how many classical oracle queries do you need to be certain which kind it is — and how many does the Deutsch–Jozsa algorithm need? What does the algorithm’s measurement show for each kind?',
      answer:
        'Classically, five. A balanced function on three bits has four 0s and four 1s, so you could ask four times and see four 0s and still not know — the fifth answer settles it: a fifth 0 means constant, a 1 means balanced. So the worst case is 2^(3−1) + 1 = 5. Deutsch–Jozsa needs exactly one query. Measure the input register and all zeros means constant; anything else means balanced — and the answer is certain, not a probability.',
    },
  },
  {
    slug: 'grovers-search-idea',
    title: 'Grover’s Search: The Idea',
    intro:
      'The last two lessons were about a promise: the function was constant or balanced, and one query told you which. This lesson drops the promise and asks a plainer question — finding one marked item in a list of N, with no order to exploit and no index to look up. Classically there is nothing clever to do: you check items one at a time until you find it. In the worst case that is N checks; on average, N/2, because the marked item is equally likely to be anywhere. Grover’s search does it in about (π/4)·√N oracle calls — a quadratic speedup. For a million items that is roughly 785 queries instead of 500,000 on average. The trick is amplitude amplification, and it is built from the two moves you already know. Start with every item in an equal superposition — the quantum version of looking at everything at once, each item holding amplitude 1/√N. Then repeat two steps. First, the oracle: the phase oracle from the last lesson flips the sign of the marked item’s amplitude and leaves the rest alone. Second, diffusion — reflection about the average: every amplitude is flipped around the average of all of them. The marked amplitude, now negative and sitting below the average, gets pushed up; every other amplitude, sitting just above the average, gets pushed down a little. The two moves together rotate the state toward the marked item by a fixed angle, 2θ, where sin θ = 1/√N. You start tilted θ toward the marked item, and after about (π/4)·√N rounds you are almost entirely there — measure, and you find it. Worked example: N = 16, so θ = arcsin(1/4) ≈ 14.5°, and each round turns the state about 29°. You start with the marked item holding 1/16 = 6.25% of the probability. After one round it holds about 47%; after two, about 91%; after three — the sweet spot — about 96%. Three oracle calls, where the classical average is eight checks and the worst case sixteen. And here is the catch that makes Grover different from every classical search: keep going past the sweet spot and the state rotates away again. A fourth round drops the chance to about 58%, and by the sixth it is back down near 13%. More work can make the answer worse, so you have to stop at the right moment — roughly (π/4)·√N rounds, no more. One more honest note: the speedup is a square root, not an exponential. Grover will not crack a password the way Shor cracks RSA; it turns a million checks into a thousand, which is a real win, but the search is still fundamentally a search.',
    animation: '/lessons/quantum-computing/animations/grovers-search-idea.html',
    check: {
      question:
        'A list holds one million items, one of them marked. Classically, how many checks do you need in the worst case and on average — and how many oracle calls does Grover’s search need? And what happens if you run twice as many Grover iterations as the sweet spot?',
      answer:
        'Classically, worst case one million checks and on average half a million — you just work through the list. Grover needs about (π/4)·√1,000,000 ≈ 785 oracle calls, roughly 637 times fewer than the classical average. But you must stop near the sweet spot: each iteration rotates the state by a fixed angle toward the marked item, and running twice as many iterations rotates it past the marked item, so the chance of measuring it falls again instead of rising.',
    },
  },
  {
    slug: 'grovers-search-hands-on',
    title: 'Grover’s Search, Hands-On: Oracle + Diffusion',
    intro:
      'The last lesson was the idea: an oracle flips the marked item’s sign, diffusion reflects every amplitude about the average, and the two moves together rotate the state toward the answer. This lesson builds both moves — as a circuit you can step through, and as a short program — for the smallest search where Grover’s trick is perfect: four items, one marked. The oracle is a phase oracle: it changes nothing you could see by measuring right away, it only flips the sign of the marked item’s amplitude. Building one for a particular item is a sandwich. Take the marked item and flip, with X gates, every qubit where it has a 0, so the marked item becomes all ones; apply a controlled-Z, which flips the sign of all-ones and nothing else; then flip those qubits back. For the marked item 10, that is X on the second qubit, a controlled-Z, X on the second qubit again — three gates, and only |10⟩ changes sign. Diffusion is the same shape with the roles reversed: Hadamards on every qubit, X on every qubit, a controlled-Z, X on every qubit, Hadamards again. Read right to left it is a mirror image of itself, which is why it is its own inverse — and the oracle is too, since X and Z each undo themselves. In Q# both blocks are short operations that can be reused and controlled, which is what makes them building blocks rather than one-off tricks: the oracle is "X(qs[1]); Controlled Z([qs[0]], qs[1]); X(qs[1]);" for the marked item 10, and diffusion is "ApplyToEachA(H, qs); ApplyToEachA(X, qs); Controlled Z([qs[0]], qs[1]); ApplyToEachA(X, qs); ApplyToEachA(H, qs);". Worked example: four items, the marked one 10. Start in |00⟩ and apply a Hadamard to both qubits: every item holds amplitude 1/2. The oracle flips the sign of |10⟩ only, giving (1/2)(|00⟩ + |01⟩ − |10⟩ + |11⟩). The average amplitude is now 1/4, and diffusion reflects every amplitude about it: the three untouched items go from 1/2 to 2×(1/4) − 1/2 = 0, and the marked item goes from −1/2 to 2×(1/4) − (−1/2) = 1. The state is exactly |10⟩ — measure it and you get 10 every single time, after one oracle call. Classically the same search takes two checks on average and four in the worst case. For bigger lists the two blocks stay exactly the same shape — the oracle’s sandwich just gains more qubits, and the controlled-Z gains more controls — and you repeat the pair of moves until you reach the sweet spot from the last lesson: three rounds for sixteen items, about 785 for a million.',
    animation: '/lessons/quantum-computing/animations/grovers-search-hands-on.html',
    check: {
      question:
        'Your marked item is 01 instead of 10. Which qubit does the oracle flip with X gates before the controlled-Z — and what does one full Grover iteration give you when you measure? Why is the answer the same shape as for 10?',
      answer:
        'The oracle flips the first qubit, qs[0]: 01 has a 0 there, so X turns 01 into 11, the controlled-Z flips the sign of 11 only, and a second X turns it back — only |01⟩ changes sign, giving (1/2)(|00⟩ − |01⟩ + |10⟩ + |11⟩). Diffusion reflects about the average, 1/4: the untouched amplitudes go to 0 and the marked one goes to 1, so the state is exactly |01⟩ and you measure 01 every time. One oracle call, where the classical average is two checks. It is the same shape as for 10 because the sandwich works for any marked item: flip the qubits where the item has a 0, so it becomes all ones, and the controlled-Z marks exactly that one.',
    },
  },
  {
    slug: 'solving-sat-with-grover',
    title: 'Grover Applied: Solving SAT Problems',
    intro:
      'The last two lessons built Grover’s search for a marked item — but real problems don’t come with an item already marked. They come as constraints. SAT — short for satisfiability — is the classic example: you have a formula made of variables and clauses, and you need an assignment of true and false to the variables that makes the whole formula true. Each clause is an OR of a few variables or their negations — (x₀ ∨ x₁) means at least one of the two must be true — and the clauses are ANDed together, so every one of them has to hold. The catch is the size of the search: n variables mean 2ⁿ assignments to try, and classically you check them one at a time. Grover’s search changes the checking, not the problem: build an oracle that recognizes a satisfying assignment — it computes the formula into an extra qubit, and with that qubit in |−⟩ the answer comes back as a phase flip on exactly the solutions, by the kickback from lesson 12 — and then run the same spread–oracle–diffusion iteration from the last lesson. The oracle is the only new part; the amplification is unchanged. Worked example: f(x₀, x₁) = (x₀ ∨ x₁) ∧ (¬x₀ ∨ x₁) ∧ (x₀ ∨ ¬x₁). Each clause knocks out one assignment — the first fails only at 00, the second only at 10, the third only at 01 — so the only satisfying assignment is 11. One Grover iteration: spread to an equal mix (every assignment amplitude 1/2), the oracle flips |11⟩ to −1/2 (average now 1/4), diffusion reflects about the average — the other three go to 0 and |11⟩ goes to 1. Measure and you get 11 every time, after one oracle call; classically the same search averages two checks. With three variables and four clauses — (x₀ ∨ x₁) ∧ (¬x₀ ∨ x₁) ∧ (x₀ ∨ x₂) ∧ (¬x₀ ∨ ¬x₂) — the solutions are 011 and 110, and one iteration again gives a solution with certainty: each holds amplitude 1/√2 after diffusion. And the scaling is where it pays: 10 variables mean 1,024 assignments — about 512 classical checks on average, about 25 Grover calls; 20 variables mean about a million assignments — 524,288 classical checks against about 804. One honest catch: Grover needs to know how many solutions there are to pick the number of rounds — here the count came from the truth table. When you can’t count the solutions in advance, you need a different trick, and that is the next lesson.',
    animation: '/lessons/quantum-computing/animations/solving-sat-with-grover.html',
    check: {
      question:
        'Take f(x, y) = (x ∨ y) ∧ (¬x ∨ ¬y). Which assignments satisfy it, and how many are there? What does one Grover iteration give you — and why is that different from the worked example?',
      answer:
        'The solutions are 01 and 10 — the first clause rules out 00 (both false) and the second rules out 11 (both true). So M = 2 out of N = 4, and θ = arcsin(√(2/4)) = 45°. One iteration rotates by 2θ = 90°, taking the state to 3θ = 135° from the all-unmarked direction, so the chance of measuring a solution is sin²(135°) = 50% — exactly what the equal starting mix already gave. Grover adds nothing here: with half the items marked, the rotation overshoots. Grover’s win comes when solutions are rare — one in four, one in a million — not when half the list already qualifies.',
    },
  },
  {
    slug: 'graph-coloring-with-grover',
    title: 'Grover Applied: Graph Coloring',
    intro:
      'Two lessons ago Grover’s search found a marked item; last lesson it solved SAT formulas. This lesson applies it to a second real constraint problem — graph coloring — and faces the question the SAT lesson left open: what if you don’t know how many solutions there are? A graph is a set of dots (vertices) joined by lines (edges). Coloring it means giving every vertex a color so that no edge joins two vertices of the same color. It sounds like a puzzle, and it is — but it is also how exam timetables are built (two exams sharing a student can’t sit at the same time), how maps are colored, and how compilers assign registers. The search space is big: n vertices and k colors mean k^n colorings to try classically. Grover’s search changes the checking, not the problem: build an oracle that recognizes a valid coloring, and run the same spread–oracle–diffusion iteration as before. The oracle is the only new part. Each edge gets one check — “do these two vertices have different colors?” — computed into a helper qubit; the answers are ANDed together, and the phase flips only when every edge passes, by the kickback from lesson 12. Then the helpers are uncomputed so the next round starts clean. Worked example: a triangle — three vertices, each joined to the other two — with three colors. Three colors need two qubits per vertex (00, 01, 10; the fourth pattern, 11, means “no color”), so three vertices take six qubits and the register holds 2^6 = 64 states. Only 27 of them are real colorings, and only 6 are valid — the ones where all three colors are used exactly once. So N = 64, M = 6, and θ = arcsin(√(6/64)) ≈ 17.8°. You start with a 9.4% chance of measuring a valid coloring. One Grover iteration lifts it to about 65%; two iterations — the sweet spot — to 99.98%. Classically the same search takes about 9 checks on average and 59 in the worst case; Grover takes 2 oracle calls. Now the open question: Grover needs M to pick the round count, and here you don’t know M in advance — counting the colorings is the hard part you were trying to avoid. The practical fix is guess-and-check with a geometric schedule: try 1 iteration, measure, and check the coloring classically — checking is cheap, just look at the edges. If it fails, try 2 iterations, then 4, then 8, doubling each time until a valid coloring appears. Each try costs its iteration count, but the total stays about √(N/M): for the triangle, the 1-iteration try works about 65% of the time, and the 2-iteration try is ~100%, so you find a coloring after about 1.7 oracle calls on average — without ever knowing M = 6. One honest limit: if no coloring exists, Grover can never find one — it just keeps returning assignments that fail the check. Grover doesn’t prove a problem has no solution; measuring M, including M = 0, takes quantum counting, which needs the phase-estimation engine of a later lesson.',
    animation: '/lessons/quantum-computing/animations/graph-coloring-with-grover.html',
    check: {
      question:
        'Take the same triangle — three vertices, each joined to the other two — but only two colors. How many valid colorings are there? What does Grover’s search do, and how would you know the answer is “none”?',
      answer:
        'None. With two colors and three mutually adjacent vertices, two of them must share a color — the pigeonhole principle — so M = 0. Then θ = arcsin(√(0/N)) = 0: the state never rotates, the chance of measuring a solution stays 0%, and every measurement returns a random assignment that fails the classical edge check. Grover alone can’t tell you “no solution exists” — it just never finds one. You’d need quantum counting to measure M = 0 directly; that needs phase estimation, a later lesson.',
    },
  },
  {
    slug: 'using-quantum-libraries',
    title: 'Using Quantum Libraries',
    intro:
      'So far you have built every circuit by hand: each gate written out, one line at a time. That works for two qubits. It does not scale — and it is not how real quantum programs are written. Real programs lean on a library: a collection of tested, reusable operations that someone else has already written, checked, and tuned. You don’t re-derive the Hadamard every time you need a mix; you call the operation that makes one. This lesson is about that shift: from writing gates to using building blocks. A library operation is a named move with a job description. The description says four things: the operation’s name, what it takes, what it gives back, and what it promises. Take ApplyToEachA: it takes an operation and a register, and applies that operation to every qubit in the register — one line, however many qubits: ApplyToEachA(H, qs) spreads two qubits or twenty with the same five words. Controlled X takes a list of control qubits and an operation, and runs the operation only where every control is 1 — one call whether it has one control or five. MeasureEachZ takes a register and returns an array of results, one per qubit. ResetAll returns a whole register to |0⟩. DumpMachine asks the simulator to print the full state vector — simulator only, since real hardware cannot show you the state. And PrepareArbitraryState builds any state you describe from its amplitudes. Operations are grouped into namespaces — chapters of the cookbook — and the docs for each one list exactly those four things: name, inputs, outputs, promises. The promises include whether the operation can be run backwards or under a control; the next lesson explains what those two promises mean and how they work. Worked example: diffusion, the second half of every Grover iteration. In lesson 15 you built it for two qubits as H–X–CZ–X–H, five moves. Written out gate by gate that is nine lines: H(qs[0]); H(qs[1]); X(qs[0]); X(qs[1]); Controlled Z([qs[0]], qs[1]); X(qs[0]); X(qs[1]); H(qs[0]); H(qs[1]);. For three qubits it is thirteen lines, because the controlled-Z gains a control and every layer gains a gate. For the six-qubit register of the triangle coloring problem it is twenty-five lines: 4n + 1 lines for n qubits. The library version is five lines for any n: ApplyToEachA(H, qs); ApplyToEachA(X, qs); Controlled Z(qs[0..Length(qs) - 2], qs[Length(qs) - 1]); ApplyToEachA(X, qs); ApplyToEachA(H, qs);. ApplyToEachA loops for you, and Controlled Z takes the whole control list as one argument, so the same five lines build diffusion for two qubits or twenty. The saving is not just typing: a hand-rolled version can lose a gate. Drop one X from the first X layer of the two-qubit version and the reflection breaks — after one Grover iteration the marked item’s probability falls from 100% to 0%, and the state lands on |00⟩ instead. Drop one from the second X layer and nothing changes — that only alters phases, which a measurement cannot see; the gates that matter are the ones before the interference happens. The library version is written once and tested; it cannot drop a gate. There is a second kind of reuse, and it is the bigger one. A library operation can take another operation as an input. Grover’s search is written once, and you hand it the oracle for your problem: GroverSearch(rounds, oracle, qs) runs the same spread–oracle–diffusion loop no matter which oracle you pass. The SAT oracle from lesson 16, the coloring oracle from lesson 17, or any other — the search never changes, only the oracle does. That is why the three Grover lessons could share one search: the oracle is a value you pass around, not code you paste in. Libraries turn a program from a long list of gates into a short list of named ideas — and each idea is one you can trust, because it was tested before you ever called it.',
    animation: '/lessons/quantum-computing/animations/using-quantum-libraries.html',
    check: {
      question:
        'For 2 qubits the library diffusion is 5 lines and the hand-rolled version is 9 lines. For 6 qubits the library version is still 5 lines — how many lines is the hand-rolled version? And if you drop one X from the first X layer of the 2-qubit hand-rolled version, what happens to the marked item’s probability after one Grover iteration?',
      answer:
        '4 × 6 + 1 = 25 lines — every layer gains a gate and the controlled-Z gains a control, so the hand-rolled version grows with the register while the library version stays at 5 lines. Dropping one X from the first X layer breaks the reflection: the marked item’s probability falls from 100% to 0% — after one iteration the state lands on |00⟩ instead of the marked item. (Dropping one from the second X layer would change nothing: that only alters the phases, which a measurement cannot see.) The library version cannot drop a gate, because it is written once and tested.',
    },
  },
  {
    slug: 'robust-quantum-programs',
    title: 'Writing Robust Quantum Programs: Adjoints, Controls, and Functors',
    intro:
      'Every gate you have met is reversible: each one has an inverse that undoes it, and the language can build that inverse for you — that is the adjoint. An operation that promises "is Adj" can be run backwards with one word: Adjoint. The adjoint of a sequence is the adjoints of the gates in the reverse order — the last gate applied is the first one undone — and getting the order wrong leaves you somewhere else entirely. H, X and Z are their own adjoints; S and T turn the other way, so S† and T† are quarter-turns and eighth-turns in reverse. The second promise is "is Ctl": the operation can be run under a control — it only happens where a control qubit is 1. Controlled X is the CNOT you already know; any operation can be controlled, including one you wrote yourself, with any number of controls. Adjoint and Controlled are called functors: they take an operation and return a new operation, the way ApplyToEachA took an operation in the last lesson. The promises matter for real programs. The SAT and coloring oracles from the last two lessons compute into helper qubits and then clean them up by running the adjoint of the computation — uncomputation — so the helpers are back to |0⟩ for the next round. And a later lesson, phase estimation, runs an oracle under a control, which only works because the oracle promises is Ctl. Not every operation can make these promises: measuring destroys the mix, so there is no way to un-measure, and Reset throws information away — neither can be Adj or Ctl. Worked example: build the operation H then S then X and run it on |0⟩. H gives |+⟩ = (|0⟩ + |1⟩)/√2; S turns it into (|0⟩ + i|1⟩)/√2; X swaps the amplitudes, giving (i|0⟩ + |1⟩)/√2. Now undo it: apply the adjoints in reverse order — X, then S†, then H. X gives (|0⟩ + i|1⟩)/√2 back; S† turns the i into 1, giving |+⟩; H turns |+⟩ back into |0⟩. The operation is exactly undone. Undo it in the forward order instead — H, then S†, then X — and you land on a 50/50 mix, not |0⟩: the order is the whole trick.',
    animation: '/lessons/quantum-computing/animations/robust-quantum-programs.html',
    check: {
      question:
        'You write the operation H then S and run it on |0⟩. What is its adjoint, and in what order do its gates run? What happens if you apply the adjoints in the forward order (H, then S†) instead of the reverse order?',
      answer:
        'The adjoint is S† then H — the adjoints of the gates, in reverse order: the last gate applied is the first one undone. Applied after H then S, it returns the qubit exactly to |0⟩: S† turns (|0⟩ + i|1⟩)/√2 back into |+⟩, and H turns |+⟩ into |0⟩. In the forward order — H then S† — you end up in the state ((1+i)/2)|0⟩ − ((1+i)/2)|1⟩, which measures 50/50: the mix is not undone at all. An operation undone in the wrong order is not undone.',
    },
  },
  {
    slug: 'quantum-fourier-transform',
    title: 'The Quantum Fourier Transform',
    intro:
      'The Fourier transform is one of the most useful tools in classical computing: it takes a signal — a list of N numbers — and rewrites it as a list of frequencies, showing which repeating patterns the signal is made of. The Quantum Fourier Transform, the QFT, is the same idea run on a quantum register: it takes an n-qubit state, which holds N = 2^n amplitudes, and returns a new state whose amplitudes are the Fourier transform of the old ones. In symbols, the QFT sends each basis state |j⟩ to a superposition of all N outcomes, QFT|j⟩ = (1/√N) Σ_k e^{2πi·jk/N}|k⟩ — every outcome gets an amplitude of the same size, 1/√N, and its phase turns with j and k. The circuit is small: on the top qubit, a Hadamard, then a controlled rotation from each lower qubit — R₂, a quarter-turn of phase, from the next qubit, R₃, an eighth-turn, from the one after, and so on — then a Hadamard on the next qubit with its own controlled rotations, down the register, and finally swaps to reverse the qubit order (or just read the register backwards). For n qubits that is n(n+1)/2 gates: 6 for three qubits, 55 for ten, 210 for twenty — where the classical transform on N = 2^n numbers needs about N·log₂N operations: 24 for N = 8, 10,240 for N = 1,024, about 21 million for N = 1,048,576. That looks like an exponential win, and the gate count is real — but there is a catch, and it is the same catch as everywhere in quantum computing: you cannot read out all N amplitudes. One measurement gives you one sample, a single k, drawn from the output probabilities. So the QFT’s power only shows up when the input has a pattern the output concentrates on. The pattern is periodicity. Feed the QFT a state that repeats with period r — the same amplitude pattern every r steps — and the output piles up on the multiples of N/r. Measure, and you almost always land on a multiple of N/r; divide N by what you measured and you have a divisor of r. That is period-finding, and it is the engine inside two of the biggest algorithms in the track: phase estimation, which reads an eigenvalue by finding a period, and Shor’s factoring, which turns factoring into period-finding. Worked example: three qubits, N = 8, and the state that holds only the even numbers, (|0⟩ + |2⟩ + |4⟩ + |6⟩)/2 — a pattern with period r = 2. Its QFT is (|0⟩ + |4⟩)/√2: every other outcome cancels out by interference, and only 0 and 4 survive, both multiples of N/r = 4. Measure and you see 0 or 4, fifty-fifty; from a 4, N/4 = 2 recovers the period exactly. Shift the pattern by one — the odd numbers, (|1⟩ + |3⟩ + |5⟩ + |7⟩)/2 — and the QFT is (|0⟩ − |4⟩)/√2: the same two outcomes, the same probabilities, only a minus sign different. The QFT finds the period, not the offset: a shift changes the phases, and a measurement cannot see phases. At the extremes: the uniform state, period 1, transforms to exactly |000⟩ — total constructive interference on one outcome; and a single basis state like |0⟩, period 8, transforms into the uniform superposition — every outcome equally likely, because a state with no pattern has no frequency to find.',
    animation: '/lessons/quantum-computing/animations/quantum-fourier-transform.html',
    check: {
      question:
        'Take the three-qubit state that holds only the odd numbers, (|1⟩ + |3⟩ + |5⟩ + |7⟩)/2 — a periodic state with period 2, shifted by one from the worked example. What does its QFT look like, and what do you measure? How does that compare with the even-numbers state, and what does it tell you about what the QFT can and cannot find?',
      answer:
        'The QFT is (|0⟩ − |4⟩)/√2: the amplitudes at k = 0 and k = 4 are +1/√2 and −1/√2, and every other amplitude is zero — the same two outcomes as the even state, with the same probabilities, 50% each, differing only by a minus sign on |4⟩. You measure 0 or 4, fifty-fifty, exactly as for the even state. The shift by one changed the phases, and a measurement sees probabilities, not phases, so it cannot tell the two states apart. That is the point: the QFT finds the period — here r = 2, since both outcomes are multiples of N/r = 4 — not where the pattern starts. From a measured 4, N/4 = 2 recovers the period; a measured 0 tells you nothing, because 0 is a multiple of N/r for every r.',
    },
  },
  {
    slug: 'phase-estimation',
    title: 'Phase Estimation',
    intro:
      'Some quantum operations have special states they leave alone except for a twist: apply the operation U to its eigenstate |ψ⟩ and you get the same state back, multiplied by a phase, U|ψ⟩ = e^{2πiφ}|ψ⟩. The number φ — between 0 and 1 — is the eigenvalue’s phase, and it is often the thing you actually want: in chemistry it is a molecule’s energy, and in Shor’s algorithm it is the period that cracks the factoring. But a phase is invisible to a measurement — you cannot read it off the state directly. Phase estimation is the circuit that reads it out, and it is built from the two ideas you already have: phase kickback and the inverse QFT. Here is the setup. You need two registers: a counting register of m qubits, and one target qubit holding the eigenstate |ψ⟩. First, spread the counting register with a Hadamard on every qubit — it becomes an even mix of all 2^m values, the quantum version of asking every possible answer at once. Second, the controlled powers: counting qubit j controls U applied 2^j times to the target — the top qubit controls U^{2^{m−1}}, the next U^{2^{m−2}}, down to the last, which controls a single U. The target is an eigenstate, so it does not change — but by kickback, each application leaves its phase on the counting qubit that controlled it. After all m controlled powers, the counting register is in the state (1/√2^m) Σ_k e^{2πiφk}|k⟩: the phase φ is now written into the counting register, as a twist that turns with k. Third, apply the inverse QFT to the counting register. The inverse QFT is the mirror image of the transform from the last lesson, and it does exactly what the QFT did for periods: it turns a phase pattern into a number. Measure, and you get a bitstring k — read it as the binary fraction k/2^m, and that is your estimate of φ. If φ is exactly a binary fraction with m bits, the answer is exact, every time. If it is not — most numbers are not — the measurement lands on one of the two nearest binary fractions, and the more counting qubits you use, the closer those are: each extra counting qubit halves the error, so m qubits pin φ down to about 1/2^m. Worked example: take U = S, the quarter-turn phase gate, whose eigenstate is |1⟩ with eigenvalue i = e^{2πi·(1/4)} — so φ = 1/4, or 0.01 in binary. Use m = 2 counting qubits. The spread gives (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2. The top counting qubit controls U² = S² = Z: it twists the |10⟩ and |11⟩ terms by −1. The bottom qubit controls a single S: it twists |01⟩ and |11⟩ by i. The register is now (1/2)(|00⟩ + i|01⟩ − |10⟩ − i|11⟩) — every outcome still equally likely, because the information is in the phases, not the probabilities. The inverse QFT turns that phase pattern into the number 01: measure and you get 01 every single time, and 01 read as a binary fraction is 1/4 — the phase, exact. One honest note: phase estimation needs the eigenstate handed to it. In practice you often start with a state that is a mix of eigenstates — then the measurement picks one of them at random, and you learn its phase. For Shor’s algorithm that is exactly what happens: the input is a mix, and whichever phase comes out tells you a period. And one more: the controlled powers are the expensive part. U^{2^j} means applying U 2^j times — for ten counting qubits the biggest power is U^512 — so the cost grows with the precision you ask for, and that tradeoff is part of what makes Shor’s algorithm — the next lesson — expensive in practice.',
    animation: '/lessons/quantum-computing/animations/phase-estimation.html',
    check: {
      question:
        'The T gate has eigenstate |1⟩ with eigenvalue e^{iπ/4}, so its phase is φ = 1/8. You run phase estimation with m = 2 counting qubits. What do you measure, and with what probabilities? And what changes if you use m = 3 counting qubits instead?',
      answer:
        'With m = 2, 1/8 is not a 2-bit binary fraction — the readings are quarters, 0, 1/4, 1/2, 3/4 — so no reading is exact. You measure 00 (φ̂ = 0) or 01 (φ̂ = 1/4), each with probability about 42.7%, and 10 or 11 with about 7.3% each; the two readings bracket the true φ = 1/8, which sits exactly halfway between them. With m = 3, φ = 1/8 = 0.001 in binary — exactly three bits — so the inverse QFT lands on |001⟩ with certainty and you measure 001 every time: φ̂ = 1/8, exact. One more counting qubit turned a bracketed estimate into an exact answer, because 1/8 needs three binary digits and two were not enough.',
    },
  },
  {
    slug: 'shors-algorithm',
    title: 'Shor’s Algorithm: The Concept',
    intro:
      'Shor’s algorithm is the most famous result in quantum computing — the reason governments and banks take the field seriously. But the surprise is what it actually does. It does not attack the number directly. It turns factoring into a problem you already know how to solve: finding a period. Here is the setup. Factoring means: given N, a product of two primes, find the primes. Multiplying is easy — anyone can multiply two 1,024-bit primes in a blink — but splitting the product back apart is hard. That one-way gap is the whole security of RSA, the encryption behind most of the internet: your public key is N, the product of two large primes, and your private key can be computed from the factors. The best classical algorithm, the number-field sieve, is sub-exponential: factoring a 2,048-bit number takes on the order of 2^112 operations — effectively never. Shor’s algorithm, from 1994, does it in polynomial time, roughly n^3 operations for an n-bit number. The trick is a classical reduction plus one quantum step. Pick a random a that shares no factor with N. Look at the powers a^x mod N — the remainder when a^x is divided by N. They repeat with some period r: a^r ≡ 1 (mod N), and r is the smallest such exponent. If r is even, and a^(r/2) is not −1 mod N, then the factors fall out of two greatest-common-divisor computations: gcd(a^(r/2) − 1, N) and gcd(a^(r/2) + 1, N). Why it works: a^r ≡ 1 means (a^(r/2) − 1)(a^(r/2) + 1) is a multiple of N, so N’s prime factors must split across the two brackets — each gcd peels one off. Euclid’s algorithm computes a gcd in microseconds, so the only hard part is finding r. And finding r is exactly what the last two lessons built: the function x ↦ a^x mod N is periodic, and the quantum Fourier transform finds periods; phase estimation reads the period off as a phase. The quantum computer’s whole job in Shor’s algorithm is one period-finding run. Worked example: factor N = 15. Pick a = 7, which shares no factor with 15. The powers mod 15: 7^0 = 1, 7^1 = 7, 7^2 = 49 ≡ 4, 7^3 ≡ 13, 7^4 ≡ 1 — so the period is r = 4. It is even, and a^(r/2) = 7^2 ≡ 4, which is not −1 mod 15 (that would be 14). So gcd(4 − 1, 15) = gcd(3, 15) = 3, and gcd(4 + 1, 15) = gcd(5, 15) = 5: 15 = 3 × 5. Not every a works: with a = 14 the powers are 1, 14, 1 — period r = 2 — but a^(r/2) = 14 ≡ −1 mod 15, so both gcds give 1 and 15, nothing new. That is not a failure of the algorithm, just a bad draw: about half of all choices of a work, so you pick another one and try again. The same recipe factors 21 (a = 2 gives period 6, and gcd(8 − 1, 21) = 7, gcd(8 + 1, 21) = 3) and 35 (a = 2 gives period 12, and gcd(29 − 1, 35) = 7, gcd(29 + 1, 35) = 5). Now the honest reality check. Shor’s algorithm threatens RSA only when the machine exists to run it. The most cited estimate, from 2021, puts factoring a 2,048-bit key at about 8 hours on roughly 20 million physical qubits — about 6,000 error-corrected logical qubits, each built from around a thousand noisy physical ones. A 2025 update cuts that to under a million physical qubits in under a week, so the estimates keep falling as the designs improve — but today’s largest machines hold around a thousand physical qubits, with error rates near 0.1% per gate and no error correction at scale. We are millions of physical qubits away. So RSA is safe today, and it will be safe for years — but encrypted data recorded today could be decrypted by the machine of tomorrow, the “harvest now, decrypt later” problem, which is why standards bodies are already moving to post-quantum cryptography. And not all cryptography breaks: symmetric encryption like AES only faces Grover’s quadratic speedup from lesson 14, so doubling the key length restores its security. This is a concepts lesson for a reason: there is no program to write here — the quantum step is phase estimation from the last lesson, and everything else is classical arithmetic you can do on paper.',
    animation: '/lessons/quantum-computing/animations/shors-algorithm.html',
    check: {
      question:
        'You want to factor N = 21 and you pick a = 8. Work out the period of 8^x mod 21, check the two conditions, and say what factors you get. Then say what would have happened if you had picked a = 5 instead.',
      answer:
        '8^0 = 1, 8^1 = 8, 8^2 = 64 ≡ 1 (mod 21) — 63 is 3 × 21, so 64 leaves remainder 1 — so the period is r = 2. It is even, and a^(r/2) = 8^1 = 8, which is not −1 mod 21 (that would be 20). So gcd(8 − 1, 21) = gcd(7, 21) = 7, and gcd(8 + 1, 21) = gcd(9, 21) = 3: 21 = 3 × 7. With a = 5: the powers are 1, 5, 4, 20, 16, 17, 1, so r = 6 — also even — but a^(r/2) = 5^3 = 125 ≡ 20 ≡ −1 (mod 21), so gcd(20 − 1, 21) = 1 and gcd(20 + 1, 21) = 21: no new factor. The run fails and you pick another a.',
    },
  },
  {
    slug: 'quantum-key-distribution-bb84',
    title: 'Quantum Key Distribution: BB84',
    intro:
      'Alice and Bob want to talk in private, but every channel between them is public — anyone can listen in. The usual fix is to agree on a secret key first and use it to scramble their messages, but agreeing on the key is itself the problem: how do you share a secret over a channel someone else can hear? Classical key exchange leans on hard maths — the same factoring that the last lesson showed Shor’s algorithm can break, given a big enough machine. BB84, named after Bennett and Brassard, who proposed it in 1984, leans on physics instead. Its security comes from two facts you already know: measuring a qubit in the wrong basis disturbs it, and an unknown quantum state cannot be copied. An eavesdropper cannot listen without leaving a fingerprint. The protocol sends one qubit per key bit, in four steps. First, Alice picks a random bit and a random basis for each qubit. There are two bases: rectilinear, written +, which is the Z basis — 0 becomes |0⟩ and 1 becomes |1⟩; and diagonal, written ×, which is the X basis — 0 becomes |+⟩ and 1 becomes |−⟩. Second, Alice sends the qubits to Bob, who measures each one in a basis he picks at random — he does not know Alice’s choice, so he guesses, and he is right about half the time. Third, Alice and Bob talk over the public channel and compare their bases — never their bits. Where the bases match, Bob’s measurement is exactly Alice’s bit; where they differ, his result is a coin flip. They throw away every qubit where the bases differed and keep the rest: that is the sifted key, about half the qubits they started with. Fourth, they check for a listener: they publicly compare a random sample of the sifted key — those bits are sacrificed, never used — and if they all agree, the key is clean. Why does the check work? Suppose Eve intercepts the qubits, measures each one, and sends a replacement on to Bob — the intercept-and-resend attack. Eve does not know Alice’s basis either, so she guesses too. Half the time she guesses right: she reads the bit correctly, resends the same state, and leaves no trace. Half the time she guesses wrong: she measures in the wrong basis, the qubit collapses to a random state of the wrong basis, and she resends that. Then even when Bob uses the right basis, his result is a coin flip — wrong half the time. So on the kept bits, Eve causes an error with probability 1/2 × 1/2 = 1/4 = 25%. Without Eve the kept bits agree perfectly — in this noiseless lab, at least; real hardware adds a little noise, so a small error rate is tolerated and the rest is cleaned up by error correction and privacy amplification, hashing the key shorter to squeeze out any partial information Eve might hold. A 25% mismatch rate in the sample is Eve’s fingerprint, and when Alice and Bob see it they throw the key away and start over. Eve learns nothing useful: the bits she read right are only part of the key, and the ones she read wrong are the ones that betrayed her. Worked example: eight qubits. Alice’s bits are 0 1 1 0 1 0 0 1 and her bases are + × × + × + + ×, so she sends |0⟩ |−⟩ |−⟩ |0⟩ |−⟩ |0⟩ |0⟩ |−⟩. Bob’s bases are × × + + × × + +, which match Alice’s at positions 2, 4, 5 and 7. At those positions Bob reads exactly Alice’s bits — 1, 0, 1, 0 — so the sifted key is 1010, and the other four qubits are discarded. Now let Eve intercept every qubit. She guesses the basis right only at position 3, which Bob discards anyway. At position 4 she guesses × where Alice used +: she measures |0⟩ in the diagonal basis, gets |−⟩, and resends it; Bob measures + and reads 1 where Alice sent 0 — the bit flips. The sifted key becomes 1110: one error in four kept bits, 25%, exactly the rate the fingerprint predicts. Alice and Bob compare a sample, see the mismatch, and know someone was listening. One honest limit: BB84 detects eavesdropping, not impersonation. The public channel where Alice and Bob compare bases has to be authenticated — otherwise Eve could simply pretend to be Bob and run the protocol with Alice herself. And the finished key is used once, as a one-time pad — the only encryption that is provably unbreakable — and then thrown away.',
    animation: '/lessons/quantum-computing/animations/quantum-key-distribution-bb84.html',
    check: {
      question:
        'Alice and Bob run BB84 and publicly compare a sample of 20 sifted bits, finding 5 mismatches. What does that suggest, and why? What would they expect to find if no one had been listening?',
      answer:
        '5 out of 20 is 25% — the fingerprint of an intercept-and-resend eavesdropper, and they should throw the key away and start over. Eve guesses Alice’s basis right half the time, which leaves no trace, and wrong half the time; a wrong guess collapses the qubit and resends a state that gives Bob the wrong bit half the time even when Bob’s basis is right — so the error rate on the kept bits is 1/2 × 1/2 = 1/4 = 25%. With no one listening, the kept bits agree: 0 mismatches in the ideal case (a small number in practice, from hardware noise, which error correction handles). The check works because the sample is sacrificed in public — the bits compared are never used in the key, so revealing them costs nothing.',
    },
  },
  {
    slug: 'quantum-error-correction-bit-flip',
    title: 'Quantum Error Correction: The Bit-Flip Code',
    intro:
      'Every lesson so far has quietly assumed perfect qubits. Real ones are not. A qubit sits in a fragile physical system — a superconducting circuit, a trapped ion — and the world keeps poking it: stray fields, heat, vibrations. Left alone, its state drifts and flips; that slow loss of the quantum state to the environment is called decoherence, and it is the single biggest obstacle between today’s machines and the million-qubit machine the Shor lesson needed. Classical computers solved their version of this problem long ago with redundancy: store three copies, and if one disagrees, outvote it. Quantum information seems to forbid both halves of that trick. You cannot copy an unknown quantum state — that is the no-cloning fact from the teleportation lesson — and you cannot inspect the copies to hold a vote, because measuring a qubit collapses it and destroys exactly what you were protecting. The bit-flip code is the way around both bans, and its idea is the seed of all quantum error correction. Spread, don’t copy. Take the qubit you care about, |ψ⟩ = α|0⟩ + β|1⟩ — call it the logical qubit — and entangle it with two fresh qubits that start in |0⟩, using two CNOT gates with the logical qubit as control. The three-qubit state becomes α|000⟩ + β|111⟩. Nothing has been copied: there is one state, spread across three qubits, and no single qubit holds α or β on its own. Now suppose noise flips one qubit — an X error, the quantum version of a classical bit flip. Say the middle qubit flips: the state becomes α|010⟩ + β|101⟩. How do you find the damage without looking at the data? Ask about agreement, not values. Measure two parity checks: do qubits 0 and 1 agree, and do qubits 1 and 2 agree? Each check is done by CNOT-ing the pair into a helper qubit and measuring only the helper. Here is why that is safe: both terms of the encoded state, 000 and 111, have the same parities — both checks read “agree, agree” — so the checks learn nothing about α and β, and the superposition survives untouched. But each possible flip breaks the pattern differently. Nothing flipped: the checks read 0, 0. Qubit 0 flipped: 1, 0. Qubit 1 flipped: 1, 1. Qubit 2 flipped: 0, 1. Those two classical bits are the syndrome — a fingerprint that names the error without naming the data. Correction is then mechanical: apply X to the qubit the syndrome names, and the state is exactly the one you encoded. Worked example: let each physical qubit flip independently with probability p = 0.10 — a bare qubit fails 10% of the time. The coded qubit fails only when two or three qubits flip in the same round, because a double flip fools the vote: the syndrome points at the one good qubit and “corrects” it into agreement with the two bad ones. That probability is 3p²(1 − p) + p³ = 3 × 0.01 × 0.9 + 0.001 = 0.028 — 2.8%, better than three times safer, from nothing but two spare qubits and two parity checks. The smaller p is, the bigger the win: at p = 0.01 the coded failure rate is about 0.03%, roughly 34 times safer. The code only helps while errors are the exception, though — above p = 0.5 the “correction” does more harm than good, which is why error correction and better hardware have to improve together. Two honest limits. First, this code catches bit flips only. A phase flip — a Z error, which changes β’s sign and leaves every parity untouched — sails straight through; catching those takes a second code layered on top, in the phase basis, and combining the two ideas leads to the full codes real machines aim for. Second, the checks themselves are operations on real hardware, so they can fail too; a useful machine needs correction cycles that tolerate faulty checks, run over and over for the whole computation. That overhead is exactly why the Shor estimate needed around a thousand physical qubits per logical qubit. Error correction is not a patch on quantum computing — at scale, it is most of the machine.',
    animation: '/lessons/quantum-computing/animations/quantum-error-correction-bit-flip.html',
    check: {
      question:
        'You encode a qubit with the bit-flip code and the parity checks come back s₁ = 0, s₂ = 1. Which qubit flipped, what is the correction — and why didn’t measuring the syndrome collapse the superposition you were protecting?',
      answer:
        'The syndrome 0, 1 is the fingerprint of qubit 2: it disagrees with qubit 1 (s₂ = 1) while qubits 0 and 1 still agree (s₁ = 0). The correction is one X gate on qubit 2, which flips it back and restores α|000⟩ + β|111⟩ exactly. The measurement was safe because the checks ask about agreement between neighbours, never about any qubit’s value — and both terms of the encoded state, 000 and 111, give the same pair of answers, so the syndrome carries no information about α or β. A measurement that cannot distinguish the two terms cannot collapse the mix between them; it only reveals where the error is.',
    },
  },
  {
    slug: 'choosing-how-to-run',
    title: 'Choosing How to Run: Simulators, Targets, and Workspaces',
    intro:
      'Every program in this track so far ran in an imaginary perfect machine. Real quantum programs run somewhere specific, and where you run one changes what you can see, how big it can be, and how much you should trust the answer. There are three places to run. The first is a simulator on your own computer: ordinary software pretending to be a quantum computer. A simulator is exact — it tracks every amplitude, so it can print the whole state for you to inspect, the trick you used to check circuits in the superposition lesson — and it is free and instant. But it pays for that exactness in memory: n qubits need 2^n amplitudes, and at 16 bytes per amplitude the bill doubles with every qubit. Twenty qubits fit in 16 megabytes; thirty need about 16 gigabytes, the whole memory of a typical laptop; forty would need about 16 terabytes, more than any single machine has. That wall is why simulators top out around thirty-odd qubits no matter how patient you are. The second place is a bigger simulator in the cloud — the same pretending, on a beefier machine, sometimes with a noise model switched on so its pretend qubits make mistakes at the same rates as a real device. That is the rehearsal stage: if your circuit falls apart under realistic noise in simulation, it will fall apart on hardware too, and you found out for free. The third place is real quantum hardware, reached through the cloud: actual physical qubits, in an actual lab, that you submit a job to and wait your turn for. Each specific runner you can submit to — a simulator or a named device — is called a target, and targets differ in the ways that matter: how many qubits they have, how they are connected, how often their results are wrong, and how long the queue is. One device might offer 27 fast, slightly sloppy qubits; another 20 slower, steadier ones. There is no best target, only the right one for the job in front of you. Cloud targets live inside a workspace: your project container, which holds your programs and your past jobs, lists the targets you are allowed to submit to, and tracks your usage and quota — the lab notebook and the key to the machines in one place. Hardware also answers differently from a simulator: it cannot print the state (measuring is all it can do, and measuring collapses), so a hardware job runs your circuit hundreds or thousands of times — those repetitions are called shots — and hands back counts: how many times each outcome appeared. Worked example: you are debugging a 24-qubit circuit that gives the wrong answer. On your laptop the state takes 2^24 × 16 bytes = 256 megabytes — it fits easily, runs instantly, and you can print the amplitudes and find the exact step where the state goes wrong. No hardware target could help you debug at all: it would hand back counts and hide the state, and you would wait in a queue for the privilege. Only once the circuit is fixed — and rehearsed on a noisy simulator — is it worth a hardware run. The rule of thumb for the whole track: debug on an ideal simulator, rehearse on a noisy one, and submit to hardware last, when the circuit is small, correct, and worth the wait.',
    animation: '/lessons/quantum-computing/animations/choosing-how-to-run.html',
    check: {
      question:
        'A colleague wants to run a 35-qubit circuit on their 16 GB laptop simulator “just overnight.” Why will that never work — and if they move it to real hardware instead, what do they give up?',
      answer:
        'A simulator stores every amplitude: 35 qubits need 2^35 amplitudes × 16 bytes ≈ 550 GB of memory — about 34 laptops’ worth — and waiting longer does not shrink it, because the memory doubles with each qubit (30 qubits already fill the 16 GB). The circuit simply does not fit, overnight or ever. On hardware the state lives in the physical qubits themselves, so there is no memory wall — but they give up the simulator’s superpowers: no printing the state to debug with (hardware returns counts from many shots, never amplitudes), no perfect answers (real devices flip a few percent of results), and no instant start (the job queues behind other people’s jobs).',
    },
  },
  {
    slug: 'running-on-real-hardware',
    title: 'Running a Program on Real Quantum Hardware',
    intro:
      'Lesson 25 ended with the rule of thumb: submit to hardware last. This lesson is about what submitting actually involves, because running on a real device is not pressing “run” — it is posting a job and collecting it later. You hand the platform three things: your program, the target you picked, and a shot count — how many times the device should repeat the circuit. In return you get a job id, a receipt you can use to ask about the job later, from any session. Before anything runs, your circuit is transpiled: rewritten into the handful of gates this particular device physically performs, with your logical qubits laid out on its real ones. That rewrite is not free. The device only connects certain pairs of qubits, and a gate between two unconnected qubits has to be routed through swaps — each swap costs three extra two-qubit gates — so the circuit that actually runs is longer and noisier than the one you wrote. A circuit that does not fit at all fails here, with a reason, before a single shot is spent. Next, the queue. A real device serves one job at a time and the whole world shares it, so jobs line up: queued, then running, then completed (or failed, or cancelled). Queue time is wall-clock time you simply wait — minutes on a quiet day, hours on a busy one — and it is the main reason hardware is the last step, not the first. When your turn comes, the device runs the shot count you booked: prepare the state, apply the transpiled circuit, measure, and start over, hundreds or thousands of times, because each measurement collapses the state and there is no way to peek mid-run. What comes back is all a hardware job ever produces: counts — how many times each outcome appeared. Reading results back means turning counts into probabilities and knowing how far to trust them. Counts are a sample, and a sample wobbles: if the true chance of an outcome is p, an estimate from N shots carries a standard error of √(p(1−p)/N). Precision is bought with shots, at a stubborn exchange rate — a hundred times the shots buys ten times the precision. Worked example: you submit the familiar state (3/5)|0⟩ + (4/5)|1⟩ — ideal answer 64% ones — to a device that flips about 4% of its results, booking 1,000 shots. The flip rate alone drags the expected reading to 0.04 + 0.92 × 0.64 ≈ 62.9%, and the job comes back with counts {0: 371, 1: 629} — 62.9% ones, with a standard error of about 1.5%. Nothing is wrong: the small drift toward 50/50 is the device’s noise (lesson 25), and the remaining wobble is sampling. Had you booked only 100 shots, the standard error would be 4.8% — too coarse to tell a healthy device from a sick one. That is the whole craft of the hardware run: transpile, queue, shoot, and read the counts with their error bar attached.',
    animation: '/lessons/quantum-computing/animations/running-on-real-hardware.html',
    check: {
      question:
        'You run the (3/5)|0⟩ + (4/5)|1⟩ state — ideal answer 64% ones — on an ideal simulator with only 100 shots, and get 58 ones. A colleague concludes the circuit must be buggy. Are they right?',
      answer:
        'No — 100 shots is far too coarse to conclude that. The standard error at N = 100 is √(0.64 × 0.36 / 100) = 4.8%, so a healthy run typically lands anywhere in roughly 59%–69% ones, and 58% is only about 1.25 standard errors from 64% — ordinary sampling luck, seen in about one run in five. To actually test the circuit they need more shots: at 1,000 shots the error bar shrinks to about 1.5%, and at 10,000 to about 0.5%. A gap is only evidence of a bug (or of device noise) once it is large compared with the error bar for the shot count booked.',
    },
  },
];
export default function QuantumComputingPage() {
  const { slug } = useParams();
  const index = LESSONS.findIndex((lesson) => lesson.slug === slug);

  // Index view: /learn/quantum-computing
  if (!slug) {
    return (
      <div className="space-y-8 max-w-4xl">
        <div>
          <h1 className="text-4xl font-mono font-bold text-quantum-cyan">Quantum Computing</h1>
          <p className="mt-3 text-gray-300 max-w-2xl">
            Quantum computing, one small idea at a time. Each lesson is a short read plus an
            interactive animation you can poke at — no physics degree, no jargon without a
            definition. Start at the top; each lesson builds on the ones before it.
          </p>
        </div>
        <div className="grid gap-4">
          {LESSONS.map((lesson, i) => (
            <Link
              key={lesson.slug}
              to={`/learn/quantum-computing/${lesson.slug}`}
              className="card-quantum p-5 block no-underline hover:border-quantum-cyan transition-all"
            >
              <div className="text-xs font-mono text-gray-500">Lesson {i + 1}</div>
              <div className="text-xl font-semibold text-white mt-1">{lesson.title}</div>
              <p className="text-sm text-gray-400 mt-2 line-clamp-2">{lesson.intro}</p>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  // Unknown slug
  if (index === -1) {
    return (
      <div className="space-y-4 max-w-4xl">
        <h1 className="text-3xl font-mono font-bold text-quantum-cyan">Lesson not found</h1>
        <Link to="/learn/quantum-computing" className="text-quantum-cyan underline">
          ← Back to Quantum Computing
        </Link>
      </div>
    );
  }

  // Lesson view: /learn/quantum-computing/:slug
  const lesson = LESSONS[index];
  const prev = index > 0 ? LESSONS[index - 1] : null;
  const next = index < LESSONS.length - 1 ? LESSONS[index + 1] : null;

  return (
    <div className="space-y-6 max-w-4xl">
      <Link to="/learn/quantum-computing" className="text-sm text-quantum-cyan underline">
        ← All Quantum Computing lessons
      </Link>
      <div>
        <div className="text-xs font-mono text-gray-500">
          Lesson {index + 1} of {LESSONS.length}
        </div>
        <h1 className="text-4xl font-mono font-bold text-quantum-cyan mt-1">{lesson.title}</h1>
        <p className="mt-3 text-gray-300 max-w-2xl">{lesson.intro}</p>
      </div>
      <div className="card-quantum overflow-hidden">
        <iframe
          src={lesson.animation}
          title={`${lesson.title} — interactive animation`}
          className="w-full block border-0"
          style={{ height: '680px' }}
          sandbox="allow-scripts"
        />
      </div>
      <div className="card-quantum p-5">
        <div className="text-sm font-mono font-bold text-quantum-cyan">
          Check your understanding
        </div>
        <p className="text-gray-300 mt-2">{lesson.check.question}</p>
        <details className="mt-3">
          <summary className="text-sm text-quantum-cyan cursor-pointer underline">
            Show the answer
          </summary>
          <p className="text-sm text-gray-400 mt-2">{lesson.check.answer}</p>
        </details>
      </div>
      <div className="flex items-center justify-between pt-2">
        {prev ? (
          <Link to={`/learn/quantum-computing/${prev.slug}`} className="btn-outline no-underline">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/learn/quantum-computing/${next.slug}`} className="btn-cyan no-underline">
            Next: {next.title} →
          </Link>
        ) : (
          <span className="text-sm text-gray-400">That is the whole track — for now. New lessons land here as they are made.</span>
        )}
      </div>
    </div>
  );
}
