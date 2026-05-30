import type { CaseSummary } from '../types';

export const mockCases: CaseSummary[] = [
  {
    id: 'CASE-001',
    summary: 'OpenShift 4.12 cluster experiencing intermittent pod failures. Pods in the openshift-monitoring namespace are stuck in CrashLoopBackOff. Error logs show "Failed to pull image registry.redhat.io/openshift4/ose-prometheus:v4.12" with "x509: certificate signed by unknown authority". Cluster was recently upgraded from 4.11. No changes made to certificate configuration. Issue affecting monitoring stack availability.',
    createdAt: '2026-05-28T10:30:00Z'
  },
  {
    id: 'CASE-002',
    summary: 'Production cluster on AWS experiencing pod networking issues. Application pods cannot reach each other across different nodes. Using OVN-Kubernetes CNI. DNS resolution works but connections timeout. ovn-controller pods showing northbound database connection errors. Network policies in place but issue persists even after removing them. Service endpoints appear healthy but traffic not routing properly.',
    createdAt: '2026-05-27T14:22:00Z'
  },
  {
    id: 'CASE-003',
    summary: 'Multiple PersistentVolumeClaims stuck in Pending state for over 2 hours. Using AWS EBS CSI driver. StorageClass is gp3-csi. Pods remain in ContainerCreating waiting for volume. Events show "waiting for a volume to be created, either by external provisioner or manually created by system administrator". CSI driver pods appear to be running. No quota issues detected.',
    createdAt: '2026-05-26T09:15:00Z'
  },
  {
    id: 'CASE-004',
    summary: 'Control plane experiencing severe performance degradation. API server responses taking 30+ seconds. etcd showing high backend commit duration warnings in logs. Frequent leader elections observed. Disk fsync duration exceeding 100ms. Control plane nodes are m5.2xlarge with gp2 EBS volumes. Cluster has 150 worker nodes and 3000+ pods. No recent configuration changes.',
    createdAt: '2026-05-25T16:45:00Z'
  },
  {
    id: 'CASE-005',
    summary: 'Users unable to login to OpenShift web console via LDAP identity provider. Receiving "Invalid username or password" errors despite correct credentials. LDAP bind working from oauth pod using ldapsearch. Configuration appears correct. No recent changes to LDAP server. Same users could authenticate yesterday. oauth-openshift pods showing "LDAP Result Code 49" in logs.',
    createdAt: '2026-05-24T11:30:00Z'
  },
  {
    id: 'CASE-006',
    summary: 'Worker node showing NotReady status after automatic certificate rotation. Kubelet logs indicate certificate signing request was denied. Pods on affected node being evicted to other nodes. Node has been NotReady for 15 minutes. Several pending CSRs visible in cluster. machine-config-daemon pod running on node. No manual intervention performed yet.',
    createdAt: '2026-05-23T13:20:00Z'
  },
  {
    id: 'CASE-007',
    summary: 'Application pods cannot resolve DNS names. Both internal service names and external domains failing. nslookup from pod returns "server can\'t find name: NXDOMAIN". CoreDNS pods running in openshift-dns namespace appear healthy. DNS service endpoints showing correct IP addresses. Issue started approximately 1 hour ago. Some pods resolving DNS fine, others failing consistently.',
    createdAt: '2026-05-22T15:50:00Z'
  },
  {
    id: 'CASE-008',
    summary: 'Control plane nodes showing memory usage above 95%. etcd pods being OOMKilled intermittently. API server performance degrading. kube-apiserver memory usage at 12GB out of 16GB allocated. No recent changes to cluster scale. Currently 200 worker nodes, 4500 pods total. Memory pressure causing cluster instability. Need to identify root cause and mitigation.',
    createdAt: '2026-05-21T10:00:00Z'
  },
  {
    id: 'CASE-009',
    summary: 'Application route returning 503 Service Unavailable despite service and pods running healthy. Route created successfully with no errors. Application accessible via direct pod IP and service ClusterIP. HAProxy router logs showing "no server is available". Ingress controller pods running normally. Route worked fine yesterday, issue appeared this morning without configuration changes.',
    createdAt: '2026-05-20T08:30:00Z'
  },
  {
    id: 'CASE-010',
    summary: 'MachineConfigPool worker stuck in DEGRADED state for 3 hours. Two worker nodes showing SchedulingDisabled status. MachineConfig update applied but not progressing. machine-config-daemon logs show sync errors. Nodes failing to drain properly with pods refusing to terminate. Need to complete the update to apply critical security patches.',
    createdAt: '2026-05-19T14:10:00Z'
  },
  {
    id: 'CASE-011',
    summary: 'Cluster autoscaler not provisioning new nodes despite 20 pods in Pending state due to insufficient CPU. MachineSet replica count not increasing. cluster-autoscaler logs show scaling decisions but no machines created. MachineAutoscaler configured with min 3, max 20 replicas. AWS account has sufficient EC2 quota. Issue preventing application deployment from scaling up.',
    createdAt: '2026-05-18T12:40:00Z'
  },
  {
    id: 'CASE-012',
    summary: 'Internal image registry pod in CrashLoopBackOff. Cannot push or pull images to internal registry. Registry operator showing degraded status. PVC for image-registry storage exists and bound. Logs indicate S3 bucket connection failures with "AccessDenied". AWS credentials secret present in openshift-image-registry namespace. Registry was working until this morning.',
    createdAt: '2026-05-17T16:25:00Z'
  },
  {
    id: 'CASE-013',
    summary: 'Developer user assigned edit role in project namespace but receiving Forbidden errors when trying to create deployments. User can view resources but cannot create or modify. oc auth can-i shows user should have permissions. RoleBinding appears correct. Same role works for other users. Group membership verified. Issue specific to one user account.',
    createdAt: '2026-05-16T09:55:00Z'
  },
  {
    id: 'CASE-014',
    summary: 'Attempting to install OpenShift Logging operator from OperatorHub but installation stuck. Subscription created successfully but InstallPlan not appearing. CSV never created. catalog-operator logs showing dependency resolution errors. Other operators install successfully. Red Hat operator catalog source healthy. Need logging operator for compliance requirements.',
    createdAt: '2026-05-15T11:15:00Z'
  },
  {
    id: 'CASE-015',
    summary: 'Pods in production namespace cannot communicate with database pods in different namespace. Created NetworkPolicy to allow traffic but connections still timing out. Both namespaces have appropriate labels. DNS resolution working between namespaces. Direct pod IP connectivity fails. Temporarily removed NetworkPolicy and connectivity restored, but need policy for security compliance.',
    createdAt: '2026-05-14T13:45:00Z'
  },
  {
    id: 'CASE-016',
    summary: 'OpenShift builds failing with "forbidden: exceeded quota: compute-resources". BuildConfig specifies 2Gi memory limit. ResourceQuota in namespace shows 5Gi memory available. Build pod never created. Completed builds not being cleaned up automatically. Namespace has 30+ completed build pods consuming resources. Need builds to succeed for CI/CD pipeline.',
    createdAt: '2026-05-13T10:20:00Z'
  },
  {
    id: 'CASE-017',
    summary: 'HTTPS route showing certificate warning in browser. Custom TLS certificate configured on route but default ingress wildcard certificate being served instead. Certificate and key uploaded correctly to secret. Secret referenced in route configuration. Certificate is valid and matches hostname. openssl shows wrong certificate chain. Route edge termination configured.',
    createdAt: '2026-05-12T15:30:00Z'
  },
  {
    id: 'CASE-018',
    summary: 'Service Mesh control plane installation failed. ServiceMeshControlPlane resource created but istiod pod not reaching Ready state. Jaeger and Kiali operators installed successfully. istiod pod showing ImagePullBackOff for pilot image. Required operators all show succeeded status. Logs indicate webhook validation failures. Need service mesh for microservices traffic management.',
    createdAt: '2026-05-11T12:00:00Z'
  },
  {
    id: 'CASE-019',
    summary: 'Pod stuck in ContainerCreating for 10 minutes with VolumeAttachment timeout error. Using Azure Disk CSI driver. Volume already attached to different node that was terminated. VolumeAttachment object shows volume still attached to old node. New pod cannot start until volume detaches. Node was scaled down by cluster autoscaler 30 minutes ago.',
    createdAt: '2026-05-10T14:50:00Z'
  },
  {
    id: 'CASE-020',
    summary: 'MachineSet unable to provision new machines on AWS. Machines stuck in Provisioning phase with ProviderError. machine-api-operator logs showing "UnauthorizedOperation: You are not authorized to perform this operation". AWS credentials secret exists. Same credentials worked last week. Attempting to scale worker machines from 10 to 15. IAM permissions may have changed.',
    createdAt: '2026-05-09T09:25:00Z'
  }
];

export const getCaseById = (id: string): CaseSummary | undefined => {
  return mockCases.find(c => c.id === id);
};
